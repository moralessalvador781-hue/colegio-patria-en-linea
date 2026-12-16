// Colegio Patria en Línea — cliente React.
// Vistas: inicio (venta), salón (niveles y lecciones), maestros,
// calendario, exámenes, práctica, avance, inscripción y creador.
// El contenido del salón (lecciones, práctica, exámenes y avance)
// requiere código de acceso válido o PIN del creador.
import { LOGO_DATA_URI } from "./logo-data";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api, type ResultRow, type SaleState, type Student } from "./api";
import { BAND_LABELS, GRADE_LABELS, LESSONS, SUBJECT_NAMES, TEACHERS, TOUR_STEPS, WEEKLY_PLAN, type Band, type GradeKey, type Lesson, type SubjectId } from "./content";
import { EXAM_MINUTES, examLabel, generateExam, generatePractice, type ExamQuestion } from "./exam";
import { isPaused, lessonSpeechText, pauseSpeaking, resumeSpeaking, speakLesson, stopSpeaking, voiceSupported } from "./voice";

type View = "inicio" | "salon" | "maestros" | "calendario" | "examenes" | "practica" | "avance" | "inscripcion" | "creador" | "profes" | "biblioteca" | "laboratorio";

const NAVY = "#1e3a5f";
const GOLD = "#a9852e";

function Shield({ size = 56 }: { size?: number }) {
  return (
    <img
      src={LOGO_DATA_URI}
      alt="Logotipo Colegio Patria en Línea"
      width={size}
      height={size}
      style={{ objectFit: "contain" }}
    />
  );
}

function fmtDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("es-MX", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}

export default function App() {
  const [view, setView] = useState<View>("inicio");
  const [state, setState] = useState<SaleState | null>(null);
  const [code, setCode] = useState<string>(() => localStorage.getItem("cpl-code") ?? "");
  const [accessKind, setAccessKind] = useState<string | null>(null);
  const [accessExpires, setAccessExpires] = useState<string | null>(null);
  const [student, setStudent] = useState<Student | null>(null);
  const [results, setResults] = useState<ResultRow[]>([]);
  const [tourStep, setTourStep] = useState<number>(() => (localStorage.getItem("cpl-tour-visto") ? -1 : 0));
  const [notice, setNotice] = useState<string>("");

  const hasAccess = accessKind !== null;

  const loadState = useCallback(async (c?: string) => {
    try {
      const s = await api.state(c || undefined);
      setState(s);
      return s;
    } catch {
      setState(null);
      return null;
    }
  }, []);

  const checkAccess = useCallback(async (c: string) => {
    if (!c) return;
    try {
      const r = await api.checkAccess(c);
      if (r.access) {
        setAccessKind(r.kind);
        setAccessExpires(r.expiresAt ?? null);
        localStorage.setItem("cpl-code", c);
        await loadState(c);
      } else {
        setAccessKind(null);
        setNotice("Tu código venció. Renueva tu mensualidad o compra otra clase.");
      }
    } catch {
      setAccessKind(null);
    }
  }, [loadState]);

  useEffect(() => {
    loadState();
    const savedStudent = localStorage.getItem("cpl-student");
    if (savedStudent) {
      try {
        setStudent(JSON.parse(savedStudent) as Student);
      } catch {
        localStorage.removeItem("cpl-student");
      }
    }
    if (code) void checkAccess(code);
    // Al fundador no se le pide clave en su teléfono: si ya entró una
    // vez con su PIN, queda guardado en este aparato y entra directo.
    const savedPin = localStorage.getItem("cpl-creator-pin");
    if (savedPin) {
      api
        .state(undefined, savedPin)
        .then((s) => {
          if (s.isCreator) {
            setAccessKind("creator");
            setState(s);
          } else {
            localStorage.removeItem("cpl-creator-pin");
          }
        })
        .catch(() => undefined);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!student) return;
    api.state(code || undefined).then((s) => setResults(s.results?.filter((r) => r.studentId === student.id) ?? [])).catch(() => undefined);
  }, [student, code]);

  const go = (v: View) => {
    stopSpeaking();
    setView(v);
    window.scrollTo(0, 0);
  };

  const navItems: { id: View; label: string; locked: boolean; showLocked?: boolean }[] = [
    { id: "inicio", label: "Inicio", locked: false },
    { id: "salon", label: "Salón", locked: !hasAccess },
    { id: "maestros", label: "Maestros", locked: false },
    { id: "calendario", label: "Calendario", locked: !hasAccess },
    { id: "examenes", label: "Exámenes", locked: !hasAccess },
    { id: "practica", label: "Práctica", locked: !hasAccess },
    { id: "biblioteca", label: "Biblioteca", locked: !hasAccess, showLocked: true },
    { id: "laboratorio", label: "Laboratorio", locked: !hasAccess, showLocked: true },
    { id: "avance", label: "Mi avance", locked: !hasAccess },
    { id: "inscripcion", label: "Inscripción", locked: false },
    { id: "profes", label: "Panel de profes", locked: false },
    { id: "creador", label: "Creador", locked: false },
  ];

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand" onClick={() => go("inicio")}>
          <Shield />
          <div>
            <div className="brand-name">Colegio Patria en Línea</div>
            <div className="brand-sub">Primaria · Secundaria · Preparatoria — 100% en línea</div>
          </div>
        </div>
        <nav className="nav">
          {navItems.map((n) => (
            <button
              key={n.id}
              className={view === n.id ? "active" : ""}
              onClick={() => (n.locked && !n.showLocked ? go("inscripcion") : go(n.id))}
              title={n.locked ? "Necesitas tu código de acceso" : undefined}
            >
              {n.label}
              {n.locked ? " 🔒" : ""}
            </button>
          ))}
        </nav>
        <div className="access-badge">
          {hasAccess ? (
            <span>✓ Acceso: {accessKind === "creator" ? "creador" : accessKind === "monthly" ? "mensualidad" : "clase"} {accessExpires ? `hasta ${fmtDate(accessExpires)}` : ""}</span>
          ) : (
            <span>Sin acceso — entra con tu código</span>
          )}
        </div>
      </header>

      {notice && (
        <div className="notice" onClick={() => setNotice("")}>
          {notice} (toca para cerrar)
        </div>
      )}

      {tourStep >= 0 && (
        <TourOverlay
          step={tourStep}
          onNext={() => setTourStep((s) => (s + 1 >= TOUR_STEPS.length ? -1 : s + 1))}
          onPrev={() => setTourStep((s) => Math.max(0, s - 1))}
          onClose={() => { localStorage.setItem("cpl-tour-visto", "1"); setTourStep(-1); }}
          onGo={(v) => go(v)}
        />
      )}

      <main className="main">
        {view === "inicio" && <HomeView state={state} onGo={go} onTour={() => setTourStep(0)} />}
        {view === "salon" && hasAccess && (
          <SalonView
            student={student}
            onStudent={(s) => { setStudent(s); localStorage.setItem("cpl-student", JSON.stringify(s)); }}
            results={results}
            onSaved={(r) => setResults((prev) => [...prev, r])}
            onGo={go}
          />
        )}
        {view === "maestros" && <TeachersView hasAccess={hasAccess} />}
        {view === "calendario" && hasAccess && <CalendarView />}
        {view === "examenes" && hasAccess && <ExamsView student={student} onSaved={(r) => setResults((prev) => [...prev, r])} />}
        {view === "practica" && hasAccess && <PracticeView student={student} onSaved={(r) => setResults((prev) => [...prev, r])} />}
        {view === "biblioteca" && <LibraryView hasAccess={hasAccess} code={code} onGo={go} />}
        {view === "laboratorio" && <LabView hasAccess={hasAccess} onGo={go} />}
        {view === "avance" && hasAccess && <ProgressView student={student} results={results} onClear={() => setResults([])} />}
        {view === "inscripcion" && (
          <AccessView
            state={state}
            onAccess={(c, kind, expires) => {
              setCode(c);
              setAccessKind(kind);
              setAccessExpires(expires);
              localStorage.setItem("cpl-code", c);
              void loadState(c);
              go("salon");
            }}
            onNotice={setNotice}
          />
        )}
        {view === "creador" && <CreatorView onCreatorAccess={() => { setAccessKind("creator"); void loadState(); }} />}
        {view === "profes" && <TeacherPanelView />}
      </main>

      <footer className="footer">
        <Shield size={32} />
        <div>
          <strong>Colegio Patria en Línea</strong> — Estudio · Disciplina · Superación
          <br />
          Institución de educación en línea de primaria, secundaria y preparatoria: clases con video en español y la voz de tu maestro en cada lección, clases presenciales con profesores capacitados 2 veces por semana, maestros por asignatura, exámenes de preparación y avance académico guardado.
          <br />
          Preparamos para los exámenes del INEA y de Prepa en Línea-SEP.
          <br />
          WhatsApp: 998 183 8125 · Precios: ${state?.prices.monthly ?? 249} MXN/mes o ${state?.prices.class ?? 240} MXN por clase de una hora.
        </div>
      </footer>
    </div>
  );
}

function TourOverlay({ step, onNext, onPrev, onClose, onGo }: { step: number; onNext: () => void; onPrev: () => void; onClose: () => void; onGo: (v: View) => void }) {
  const s = TOUR_STEPS[step];
  const last = step + 1 >= TOUR_STEPS.length;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && !last) onNext();
      if (e.key === "ArrowLeft" && step > 0) onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, last, onNext, onPrev, onClose]);
  if (!s) return null;
  return (
    <div className="tour-overlay" role="dialog" aria-label="Recorrido de bienvenida">
      <div className="tour-card">
        <button className="tour-close" onClick={onClose} aria-label="Cerrar">✕</button>
        <div className="tour-count">Recorrido de bienvenida · Paso {step + 1} de {TOUR_STEPS.length}</div>
        <h2>{s.title}</h2>
        <p>{s.text}</p>
        {s.chips && (
          <div className="chips">
            {s.chips.map((c) => (
              <span key={c} className="chip">{c}</span>
            ))}
          </div>
        )}
        {s.bullets && (
          <ul className="tour-bullets">
            {s.bullets.map((b) => (
              <li key={b}>✓ {b}</li>
            ))}
          </ul>
        )}
        {s.text2 && <p>{s.text2}</p>}
        <div className="tour-actions">
          <button className="btn-ghost" onClick={onClose}>Saltar recorrido</button>
          <div className="tour-nav">
            {step > 0 && (
              <button className="btn-ghost" onClick={onPrev}>Anterior</button>
            )}
            {last ? (
              <>
                <button className="btn-primary" onClick={onClose}>Empezar a estudiar</button>
                <button className="btn-ghost" onClick={() => { onClose(); onGo("inscripcion"); }}>Ver inscripciones</button>
              </>
            ) : (
              <button className="btn-primary" onClick={onNext}>Siguiente</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeView({ state, onGo, onTour }: { state: SaleState | null; onGo: (v: View) => void; onTour: () => void }) {
  const monthly = state?.prices.monthly ?? 249;
  const annual = state?.prices.annual ?? 1999;
  const classPrice = state?.prices.class ?? 240;
  const wa = state?.whatsapp ?? "9981838125";
  return (
    <div>
      <section className="hero">
        <Shield size={84} />
        <p className="hero-label">Educación básica y media superior · Modalidad en línea</p>
        <h1>Formación académica de primaria a preparatoria</h1>
        <p className="hero-sub">
          En el Colegio Patria en Línea estudias primaria, secundaria y preparatoria sin salir de casa: clases y lecciones por grado,
          maestros virtuales especializados en cada asignatura, cada uno con su propia voz, video de clase en español en cada lección
          y exámenes de preparación para medir tu avance.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => onGo("inscripcion")}>Comenzar a estudiar</button>
          <button className="btn-ghost" onClick={() => onGo("maestros")}>Conocer a los maestros</button>
          <button className="btn-ghost" onClick={onTour}>Ver recorrido de bienvenida</button>
        </div>
        <p className="hero-note">Lecciones cortas y claras, ejercicios con respuesta al momento, exámenes de preparación y tu avance guardado.</p>
        <p className="hero-price-line">${classPrice} MXN por clase de una hora · o ${monthly} MXN al mes, todo incluido</p>
        <div className="hero-actions">
          <a className="btn-whatsapp" href={`https://wa.me/52${wa}?text=${encodeURIComponent("Hola, quiero inscribirme en Colegio Patria en Línea.")}`} target="_blank" rel="noreferrer">
            WhatsApp 998 183 8125
          </a>
        </div>
        {!state?.saleMode && (
          <p className="hero-note">Las inscripciones con pago en línea se activan pronto. Mientras tanto, inscríbete por WhatsApp.</p>
        )}
      </section>

      <section className="section">
        <h2>Niveles educativos</h2>
        <p>Primaria, secundaria y preparatoria. Selecciona tu grado para ingresar a tu salón: cada grado cuenta con sus lecciones por asignatura y su plan semanal de clases.</p>
        <div className="grid-3">
          <div className="card"><h3>Primaria</h3><p>1° a 6° grado, en 3 grupos: 1°–2°, 3°–4° y 5°–6°. 12 lecciones por grupo con video y voz.</p></div>
          <div className="card"><h3>Secundaria</h3><p>1° a 3° de secundaria. 13 lecciones: matemáticas, español, ciencias, historia e inglés.</p></div>
          <div className="card"><h3>Preparatoria</h3><p>Semestres 1 a 6. 13 lecciones de nivel prepa, con exámenes de preparación.</p></div>
        </div>
      </section>

      <section className="section">
        <h2>Plan de estudios</h2>
        <p>Asignaturas de Matemáticas, Español, Ciencias, Historia y Geografía e Inglés en cada grado, con video de clase en español en cada lección y exámenes de preparación para medir el avance académico.</p>
        <h3>Exámenes de preparación</h3>
        <ul>
          <li>Simulacros por grado con preguntas de todas las materias.</li>
          <li>15 preguntas con tiempo, como un examen de verdad, y resultado al momento.</li>
          <li>Cada examen se guarda en tu avance para ver cómo mejoras semana a semana.</li>
          <li>Hay exámenes de preparación para primaria, secundaria y preparatoria.</li>
        </ul>
        <button className="btn-primary" onClick={() => onGo("examenes")}>Presentar un examen de preparación</button>
        <h3>Estructura académica</h3>
        <ul>
          <li>Primaria de 1° a 6°, secundaria de 1° a 3° y preparatoria de semestre 1 a 6.</li>
          <li>Clases y lecciones por grado en Matemáticas, Español, Ciencias, Historia y Geografía e Inglés.</li>
          <li>Plan de clases de la semana, práctica diaria y repaso mixto.</li>
          <li>Maestros virtuales por asignatura, cada uno con su propia voz que te lee la lección, y avance guardado por alumno.</li>
        </ul>
      </section>

      <section className="section">
        <h2>Maestros por asignatura</h2>
        <p>
          Planta docente virtual especializada en cada asignatura, capacitada con el contenido completo de su materia. Cada maestro
          tiene su propia voz: escúchalo aquí y en cada lección de su materia, y consulta tus dudas en cualquier momento.
        </p>
        <div className="grid-3">
          {TEACHERS.map((t) => (
            <div className="card" key={t.id}>
              <h3>{t.name}</h3>
              <p>{SUBJECT_NAMES[t.subject]}</p>
              <p className="muted">{t.greeting}</p>
            </div>
          ))}
        </div>
        <div className="card">
          <h3>Atención a dudas académicas</h3>
          <p>Entra con tu maestro de la materia y pregúntale directamente.</p>
          <button className="btn-primary" onClick={() => onGo("maestros")}>Preguntar a un maestro</button>
        </div>
      </section>

      <section className="section">
        <h2>Calendario de clases</h2>
        <p>Plan semanal: una clase por día, de lunes a viernes, cada una con su video.</p>
        <button className="btn-primary" onClick={() => onGo("calendario")}>Consultar el calendario completo</button>
      </section>

      <section className="section">
        <h2>Inscripciones y colegiaturas</h2>
        <p>
          Primaria, secundaria y preparatoria en línea: clases y lecciones por grado, maestros virtuales por asignatura, práctica,
          exámenes de preparación y tu avance guardado. Paga con tarjeta por Stripe o por transferencia a la CLABE Spin con concepto
          «patria»; tu pago se detecta solo y tu código llega a tu correo.
        </p>
        <div className="grid-3">
          <div className="card">
            <h3>Clase suelta · pagas clase por clase — ${classPrice} MXN/clase</h3>
            <ul>
              <li>Una clase de una hora con video, lección y ejercicios, sin compromiso de mes</li>
              <li>Tu código te abre la escuela 24 horas para tomarla</li>
              <li>Ideal para probar o reforzar un tema</li>
            </ul>
            <button className="btn-primary" onClick={() => onGo("inscripcion")}>Tomar una clase · ${classPrice}</button>
          </div>
          <div className="card">
            <h3>Mensualidad · toda la escuela — ${monthly} MXN/mes</h3>
            <ul>
              <li>Todas las materias, grados, maestros y videos de clase, todo el mes</li>
              <li>Exámenes de preparación y avance guardado</li>
              <li>Prueba gratis de 24 horas al entrar con tu código</li>
            </ul>
            <button className="btn-primary" onClick={() => onGo("inscripcion")}>Inscribirme por mes · ${monthly}</button>
          </div>
        </div>
        <p>¿Cuál te conviene? Si tomas 4 clases o más al mes, la mensualidad te sale más barata. Tarjeta por Stripe o transferencia Spin, en las dos opciones.</p>
      </section>

      <section className="section">
        <h2>¿Y el certificado?</h2>
        <p>
          Nosotros te preparamos y el INEA o la SEP te acredita. Primaria y secundaria: te preparamos para los exámenes del INEA
          (para personas de 15 años o más), gratis, con certificado oficial de la SEP. Preparatoria: te preparamos para Prepa en Línea-SEP
          (gratis) o para el examen único ACREDITA-BACH del CENEVAL. El cobro es por la preparación.
        </p>
      </section>

      <section className="section">
        <h2>Proceso de estudio</h2>
        <div className="grid-3">
          <div className="card"><h3>1. Elige tu grado</h3><p>Primaria, secundaria o preparatoria: entra a tu salón y sigue tu plan de clases de la semana.</p></div>
          <div className="card"><h3>2. Toma tus clases</h3><p>Lecciones cortas y claras por materia, con ejercicios y respuesta al momento en tu teléfono o computadora.</p></div>
          <div className="card"><h3>3. Pregunta y examínate</h3><p>Resuelve tus dudas con tu maestro virtual y mide tu avance con exámenes de preparación.</p></div>
        </div>
      </section>
    </div>
  );
}

// ---------------- Salón ----------------

function SalonView({
  student,
  onStudent,
  results,
  onSaved,
  onGo,
}: {
  student: Student | null;
  onStudent: (s: Student) => void;
  results: ResultRow[];
  onSaved: (r: ResultRow) => void;
  onGo: (v: View) => void;
}) {
  const [band, setBand] = useState<Band>("f3");
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [level, setLevel] = useState("primaria");
  const [grade, setGrade] = useState("1°");
  const [error, setError] = useState("");

  const lessons = useMemo(() => LESSONS.filter((l) => l.band === band), [band]);
  const lesson = LESSONS.find((l) => l.id === lessonId) ?? null;
  const done = useMemo(() => new Set(results.filter((r) => r.completed && r.kind === "lesson").map((r) => r.lessonKey)), [results]);

  if (!student) {
    return (
      <section className="section">
        <h2>¿Quién va a estudiar?</h2>
        <p>Crea tu perfil de alumno para guardar tu avance. Un perfil por alumno.</p>
        <label>Nombre completo<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre" /></label>
        <label>
          Nivel
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="primaria">Primaria</option>
            <option value="secundaria">Secundaria</option>
            <option value="preparatoria">Preparatoria</option>
          </select>
        </label>
        <label>
          Grado
          <select value={grade} onChange={(e) => setGrade(e.target.value)}>
            {level === "primaria" && ["1°", "2°", "3°", "4°", "5°", "6°"].map((g) => <option key={g}>{g}</option>)}
            {level === "secundaria" && ["1°", "2°", "3°"].map((g) => <option key={g}>{g}</option>)}
            {level === "preparatoria" && ["1°", "2°", "3°", "4°", "5°", "6°"].map((g) => <option key={g}>{g} semestre</option>)}
          </select>
        </label>
        {error && <p className="error">{error}</p>}
        <button
          className="btn-primary"
          onClick={async () => {
            try {
              const r = await api.createStudent(name, level, grade);
              onStudent(r.student);
            } catch (e) {
              setError((e as Error).message);
            }
          }}
        >
          Crear mi perfil
        </button>
      </section>
    );
  }

  if (lesson) {
    return <LessonView lesson={lesson} student={student} done={done.has(lesson.id)} onBack={() => setLessonId(null)} onSaved={onSaved} />;
  }

  const subjects = ["matematicas", "espanol", "ciencias", "historia", "ingles"] as SubjectId[];
  return (
    <section className="section">
      <h2>Salón — {student.name}</h2>
      <p className="muted">{student.level} · {student.grade} · Avance: {done.size} de {LESSONS.length} lecciones</p>
      <div className="hero-actions" style={{ justifyContent: "flex-start" }}>
        <button className="btn-ghost" onClick={() => onGo("biblioteca")}>📚 Biblioteca virtual</button>
        <button className="btn-ghost" onClick={() => onGo("laboratorio")}>🧪 Laboratorio virtual</button>
      </div>
      <div className="tabs">
        {(Object.keys(BAND_LABELS) as Band[]).map((b) => (
          <button key={b} className={band === b ? "active" : ""} onClick={() => setBand(b)}>
            {BAND_LABELS[b]}
          </button>
        ))}
      </div>
      {subjects.map((s) => {
        const list = lessons.filter((l) => l.subject === s);
        if (list.length === 0) return null;
        return (
          <div key={s}>
            <h3>{SUBJECT_NAMES[s]} — {TEACHERS.find((t) => t.subject === s)?.name}</h3>
            <div className="lesson-list">
              {list.map((l) => (
                <button key={l.id} className="lesson-row" onClick={() => setLessonId(l.id)}>
                  <span>{done.has(l.id) ? "✓ " : ""}{l.title}</span>
                  <span className="muted">Video + voz</span>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

function LessonView({
  lesson,
  student,
  done,
  onBack,
  onSaved,
}: {
  lesson: Lesson;
  student: Student;
  done: boolean;
  onBack: () => void;
  onSaved: (r: ResultRow) => void;
}) {
  const teacher = TEACHERS.find((t) => t.subject === lesson.subject)!;
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [saved, setSaved] = useState(done);

  useEffect(() => () => stopSpeaking(), []);

  const score = lesson.questions.filter((q, i) => answers[i] === q.answer).length;

  return (
    <section className="section">
      <button className="btn-ghost" onClick={() => { stopSpeaking(); onBack(); }}>← Volver al salón</button>
      <h2>{lesson.title}</h2>
      <p className="muted">{lesson.gradeLabel} · {SUBJECT_NAMES[lesson.subject]} · Maestra(o): {teacher.name}</p>

      {lesson.videoId ? (
        <div className="video-wrap">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${lesson.videoId}`}
            title={lesson.videoTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          <p className="muted">Video: {lesson.videoTitle} — {lesson.channel}</p>
        </div>
      ) : (
        <p className="notice">El video de esta lección está en revisión y se agregará pronto. Mientras tanto, lee la lección y escucha a tu profe.</p>
      )}

      <div className="voice-box">
        <strong>🎧 Escuchar la lección con {teacher.name}</strong>
        <p className="muted">«{teacher.greeting}»</p>
        {!voiceSupported() && <p className="error">Tu navegador no tiene lectura en voz alta. Prueba en Chrome o Safari.</p>}
        <div className="voice-actions">
          <button
            className="btn-primary"
            disabled={!voiceSupported()}
            onClick={() => {
              speakLesson(teacher, lessonSpeechText(lesson), () => { setSpeaking(false); setPaused(false); });
              setSpeaking(true);
              setPaused(false);
            }}
          >
            ▶ Reproducir
          </button>
          <button
            className="btn-ghost"
            disabled={!speaking}
            onClick={() => { if (isPaused()) { resumeSpeaking(); setPaused(false); } else { pauseSpeaking(); setPaused(true); } }}
          >
            {paused ? "▶ Seguir" : "⏸ Pausar"}
          </button>
          <button className="btn-ghost" disabled={!speaking && !paused} onClick={() => { stopSpeaking(); setSpeaking(false); setPaused(false); }}>
            ⏹ Detener
          </button>
        </div>
        {speaking && <p className="muted">{paused ? "En pausa." : "Leyendo la lección…"}</p>}
      </div>

      <h3>La lección</h3>
      <p><strong>Objetivo:</strong> {lesson.objective}</p>
      <p>{lesson.paragraphs[0]}</p>
      <p>{lesson.paragraphs[1]}</p>
      <p><strong>Ejemplo:</strong> {lesson.example}</p>

      <h3>Práctica — 3 preguntas</h3>
      {lesson.questions.map((q, i) => (
        <div className="question" key={i}>
          <p><strong>{i + 1}. {q.q}</strong></p>
          {q.options.map((opt, j) => (
            <label key={j} className="option">
              <input
                type="radio"
                name={`q-${lesson.id}-${i}`}
                checked={answers[i] === j}
                onChange={() => setAnswers((a) => ({ ...a, [i]: j }))}
              />
              {opt}
              {checked && j === q.answer && " ✓"}
              {checked && answers[i] === j && j !== q.answer && " ✗"}
            </label>
          ))}
        </div>
      ))}
      <button className="btn-primary" onClick={() => setChecked(true)}>Revisar mis respuestas</button>
      {checked && (
        <p>
          Sacaste {score} de 3.{" "}
          {score === 3 ? "¡Perfecto! Ya dominas esta lección." : score >= 2 ? "Muy bien, repasa la que falló." : "Repasa la lección y vuelve a intentar."}
        </p>
      )}
      <div>
        <button
          className="btn-primary"
          disabled={saved}
          onClick={async () => {
            const r = await api.saveResult(student.id, lesson.id, "lesson", checked ? score : null, true);
            onSaved(r.result);
            setSaved(true);
          }}
        >
          {saved ? "✓ Lección completada" : "Marcar lección como completada"}
        </button>
      </div>
    </section>
  );
}

// ---------------- Maestros ----------------

function TeachersView({ hasAccess }: { hasAccess: boolean }) {
  const [subject, setSubject] = useState<SubjectId>("matematicas");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState("");
  const teacher = TEACHERS.find((t) => t.subject === subject)!;

  return (
    <section className="section">
      <h2>Maestros virtuales</h2>
      <p>Un maestro por materia. Cada uno tiene su propia voz y responde tus dudas en español sencillo, con ejemplos.</p>
      <div className="grid-3">
        {TEACHERS.map((t) => (
          <div key={t.id} className={`card ${subject === t.subject ? "selected" : ""}`} onClick={() => setSubject(t.subject)}>
            <h3>{t.name}</h3>
            <p>{SUBJECT_NAMES[t.subject]}</p>
            <p className="muted">{t.greeting}</p>
          </div>
        ))}
      </div>
      <h3>Pregúntale a {teacher.name}</h3>
      {!hasAccess && <p className="notice">Para preguntarle a tu maestro necesitas tu código de acceso. Entra en Inscripción.</p>}
      <textarea value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Escribe tu duda, por ejemplo: ¿cómo se resuelve una ecuación?" rows={3} disabled={!hasAccess} />
      {error && <p className="error">{error}</p>}
      <button
        className="btn-primary"
        disabled={!hasAccess || asking || question.trim().length < 2}
        onClick={async () => {
          setAsking(true);
          setError("");
          try {
            const r = await api.askTeacher(subject, question.trim());
            setAnswer(r.answer);
          } catch (e) {
            setError((e as Error).message);
          } finally {
            setAsking(false);
          }
        }}
      >
        {asking ? "Pensando…" : "Preguntar"}
      </button>
      {answer && (
        <div className="answer-box">
          <strong>{teacher.name} responde:</strong>
          <p>{answer}</p>
        </div>
      )}
    </section>
  );
}

// ---------------- Calendario ----------------

function CalendarView() {
  const [gradeKey, setGradeKey] = useState<GradeKey>("p1");
  const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
  const plan = WEEKLY_PLAN[gradeKey];
  return (
    <section className="section">
      <h2>Calendario de clases</h2>
      <p>Plan semanal de {GRADE_LABELS[gradeKey]}: una clase por día, de lunes a viernes, cada una con su video.</p>
      <label>
        Tu grado
        <select value={gradeKey} onChange={(e) => setGradeKey(e.target.value as GradeKey)}>
          {(Object.keys(GRADE_LABELS) as GradeKey[]).map((g) => (
            <option key={g} value={g}>{GRADE_LABELS[g]}</option>
          ))}
        </select>
      </label>
      <div className="calendar">
        {days.map((d, i) => {
          const lesson = LESSONS.find((l) => l.id === plan[i]);
          return (
            <div key={d} className="calendar-day">
              <strong>{d}</strong>
              <p>{lesson ? `${SUBJECT_NAMES[lesson.subject]} — ${lesson.title}` : "—"}</p>
              {lesson && <p className="muted">Video de clase en español</p>}
            </div>
          );
        })}
        <div className="calendar-day">
          <strong>Sábado</strong>
          <p>Examen de preparación de 15 preguntas</p>
        </div>
        <div className="calendar-day">
          <strong>Domingo</strong>
          <p>Descanso o repaso de la semana</p>
        </div>
      </div>
      <p className="muted">Consejo: estudia a la misma hora todos los días. 30 minutos diarios bastan para avanzar una lección por día.</p>
    </section>
  );
}

// ---------------- Exámenes ----------------

function ExamsView({ student, onSaved }: { student: Student | null; onSaved: (r: ResultRow) => void }) {
  const [band, setBand] = useState<Band>("f3");
  const [exam, setExam] = useState<ExamQuestion[] | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_MINUTES * 60);
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => { if (timerRef.current) window.clearInterval(timerRef.current); }, []);

  const start = () => {
    setExam(generateExam(band));
    setAnswers({});
    setSecondsLeft(EXAM_MINUTES * 60);
    setFinished(false);
    setSaved(false);
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  };

  const score = exam ? exam.filter((q, i) => answers[i] === q.answer).length : 0;
  const mm = Math.floor(secondsLeft / 60);
  const ss = String(secondsLeft % 60).padStart(2, "0");

  if (!student) {
    return (
      <section className="section">
        <h2>Exámenes de preparación</h2>
        <p>Primero crea tu perfil de alumno en el Salón para guardar tus resultados.</p>
      </section>
    );
  }

  return (
    <section className="section">
      <h2>Exámenes de preparación</h2>
      <p>15 preguntas con tiempo ({EXAM_MINUTES} minutos), como los exámenes reales del INEA y de prepa. Cada intento genera preguntas nuevas. Al terminar ves tu etiqueta: Sobresaliente (80% o más), Aprobado (50% o más) o A repasar, con la explicación de cada pregunta.</p>
      {!exam && (
        <div>
          <label>
            Nivel del examen
            <select value={band} onChange={(e) => setBand(e.target.value as Band)}>
              {(Object.keys(BAND_LABELS) as Band[]).map((b) => (
                <option key={b} value={b}>{BAND_LABELS[b]}</option>
              ))}
            </select>
          </label>
          <button className="btn-primary" onClick={start}>Empezar examen</button>
        </div>
      )}
      {exam && !finished && (
        <div>
          <p className="timer">⏱ Tiempo restante: {mm}:{ss}</p>
          {exam.map((q, i) => (
            <div className="question" key={i}>
              <p><strong>{i + 1}. {q.q}</strong> <span className="muted">({q.lessonTitle})</span></p>
              {q.options.map((opt, j) => (
                <label key={j} className="option">
                  <input type="radio" name={`exam-${i}`} checked={answers[i] === j} onChange={() => setAnswers((a) => ({ ...a, [i]: j }))} />
                  {opt}
                </label>
              ))}
            </div>
          ))}
          <button
            className="btn-primary"
            onClick={() => { if (timerRef.current) window.clearInterval(timerRef.current); setFinished(true); }}
          >
            Terminar examen
          </button>
        </div>
      )}
      {exam && finished && (
        <div>
          <h3>Resultado: {score} de 15 correctas — {examLabel(score, 15).label}</h3>
          <p>{examLabel(score, 15).text}</p>
          <h3>Revisión de tus respuestas</h3>
          {exam.map((q, i) => {
            const ok = answers[i] === q.answer;
            return (
              <div className="question" key={i}>
                <p><strong>{i + 1}. {q.q}</strong> <span className="muted">({q.lessonTitle})</span></p>
                <p>{ok ? "✓ Correcta" : `✗ Tu respuesta: ${q.options[answers[i] ?? -1] ?? "sin contestar"}`}</p>
                {!ok && <p>Respuesta correcta: <strong>{q.options[q.answer]}</strong></p>}
                {q.why && <p className="muted">Por qué: {q.why}</p>}
              </div>
            );
          })}
          <button
            className="btn-primary"
            disabled={saved}
            onClick={async () => {
              const r = await api.saveResult(student.id, `examen-${band}`, "exam", score, true);
              onSaved(r.result);
              setSaved(true);
            }}
          >
            {saved ? "✓ Resultado guardado" : "Guardar mi resultado"}
          </button>
          <button className="btn-ghost" onClick={() => { setExam(null); setFinished(false); }}>Hacer otro examen</button>
        </div>
      )}
    </section>
  );
}

// ---------------- Práctica ----------------

function PracticeView({ student, onSaved }: { student: Student | null; onSaved: (r: ResultRow) => void }) {
  const [mode, setMode] = useState<"rapida" | "examen">("rapida");
  const [lessonId, setLessonId] = useState<string>(LESSONS[0]?.id ?? "");
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [band, setBand] = useState<Band>("f3");
  const [practice, setPractice] = useState<ExamQuestion[] | null>(null);
  const [pAnswers, setPAnswers] = useState<Record<number, number>>({});
  const [pChecked, setPChecked] = useState(false);
  const [pSaved, setPSaved] = useState(false);
  const lesson = LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0]!;
  const score = lesson.questions.filter((q, i) => answers[i] === q.answer).length;
  const pScore = practice ? practice.filter((q, i) => pAnswers[i] === q.answer).length : 0;

  if (!student) {
    return (
      <section className="section">
        <h2>Práctica</h2>
        <p>Primero crea tu perfil de alumno en el Salón para guardar tu práctica.</p>
      </section>
    );
  }

  return (
    <section className="section">
      <h2>Práctica</h2>
      <div className="tabs">
        <button className={mode === "rapida" ? "active" : ""} onClick={() => setMode("rapida")}>Práctica rápida</button>
        <button className={mode === "examen" ? "active" : ""} onClick={() => setMode("examen")}>Práctica tipo examen</button>
      </div>

      {mode === "rapida" && (
        <div>
          <p>Elige una lección y responde sus 3 preguntas. Sin tiempo, para aprender tranquilo.</p>
          <label>
            Lección
            <select
              value={lessonId}
              onChange={(e) => { setLessonId(e.target.value); setAnswers({}); setChecked(false); }}
            >
              {LESSONS.map((l) => (
                <option key={l.id} value={l.id}>{l.gradeLabel} — {l.title}</option>
              ))}
            </select>
          </label>
          <h3>{lesson.title}</h3>
          {lesson.questions.map((q, i) => (
            <div className="question" key={i}>
              <p><strong>{i + 1}. {q.q}</strong></p>
              {q.options.map((opt, j) => (
                <label key={j} className="option">
                  <input type="radio" name={`pr-${lesson.id}-${i}`} checked={answers[i] === j} onChange={() => setAnswers((a) => ({ ...a, [i]: j }))} />
                  {opt}
                  {checked && j === q.answer && " ✓"}
                  {checked && answers[i] === j && j !== q.answer && " ✗"}
                </label>
              ))}
            </div>
          ))}
          <button className="btn-primary" onClick={() => setChecked(true)}>Revisar</button>
          {checked && (
            <p>
              Sacaste {score} de 3.{" "}
              <button
                className="btn-ghost"
                onClick={async () => {
                  const r = await api.saveResult(student.id, lesson.id, "practice", score, true);
                  onSaved(r.result);
                  setChecked(false);
                  setAnswers({});
                }}
              >
                Guardar práctica
              </button>
            </p>
          )}
        </div>
      )}

      {mode === "examen" && (
        <div>
          <p>
            Práctica tipo examen: 18 preguntas como en un examen de verdad — 10 ejercicios de matemáticas generados para tu nivel
            y 8 preguntas mixtas de todas las materias de tu grado. Sin límite de tiempo: practica con calma y revisa la
            explicación de cada pregunta al final.
          </p>
          {!practice && (
            <div>
              <label>
                Nivel de la práctica
                <select value={band} onChange={(e) => setBand(e.target.value as Band)}>
                  {(Object.keys(BAND_LABELS) as Band[]).map((b) => (
                    <option key={b} value={b}>{BAND_LABELS[b]}</option>
                  ))}
                </select>
              </label>
              <button
                className="btn-primary"
                onClick={() => {
                  setPractice(generatePractice(band));
                  setPAnswers({});
                  setPChecked(false);
                  setPSaved(false);
                }}
              >
                Empezar práctica tipo examen
              </button>
            </div>
          )}
          {practice && !pChecked && (
            <div>
              {practice.map((q, i) => (
                <div className="question" key={i}>
                  <p><strong>{i + 1}. {q.q}</strong> <span className="muted">({q.lessonTitle})</span></p>
                  {q.options.map((opt, j) => (
                    <label key={j} className="option">
                      <input type="radio" name={`pe-${i}`} checked={pAnswers[i] === j} onChange={() => setPAnswers((a) => ({ ...a, [i]: j }))} />
                      {opt}
                    </label>
                  ))}
                </div>
              ))}
              <button className="btn-primary" onClick={() => setPChecked(true)}>Revisar mis respuestas</button>
            </div>
          )}
          {practice && pChecked && (
            <div>
              <h3>Resultado: {pScore} de 18 correctas — {examLabel(pScore, 18).label}</h3>
              <p>{examLabel(pScore, 18).text}</p>
              {practice.map((q, i) => {
                const ok = pAnswers[i] === q.answer;
                return (
                  <div className="question" key={i}>
                    <p><strong>{i + 1}. {q.q}</strong> <span className="muted">({q.lessonTitle})</span></p>
                    <p>{ok ? "✓ Correcta" : `✗ Tu respuesta: ${q.options[pAnswers[i] ?? -1] ?? "sin contestar"}`}</p>
                    {!ok && <p>Respuesta correcta: <strong>{q.options[q.answer]}</strong></p>}
                    {q.why && <p className="muted">Por qué: {q.why}</p>}
                  </div>
                );
              })}
              <button
                className="btn-primary"
                disabled={pSaved}
                onClick={async () => {
                  const r = await api.saveResult(student.id, `practica-examen-${band}`, "practice", pScore, true);
                  onSaved(r.result);
                  setPSaved(true);
                }}
              >
                {pSaved ? "✓ Práctica guardada" : "Guardar mi práctica"}
              </button>{" "}
              <button className="btn-ghost" onClick={() => { setPractice(null); setPChecked(false); }}>Hacer otra práctica</button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

// ---------------- Mi avance ----------------

function ProgressView({ student, results, onClear }: { student: Student | null; results: ResultRow[]; onClear: () => void }) {
  if (!student) {
    return (
      <section className="section">
        <h2>Mi avance</h2>
        <p>Primero crea tu perfil de alumno en el Salón.</p>
      </section>
    );
  }
  const lessonsDone = new Set(results.filter((r) => r.kind === "lesson" && r.completed).map((r) => r.lessonKey)).size;
  const exams = results.filter((r) => r.kind === "exam");
  const lastExam = exams.length > 0 ? exams[exams.length - 1] : null;
  return (
    <section className="section">
      <h2>Mi avance — {student.name}</h2>
      <p>{student.level} · {student.grade}</p>
      <div className="grid-3">
        <div className="card"><h3>{lessonsDone} / {LESSONS.length}</h3><p>lecciones completadas</p></div>
        <div className="card"><h3>{exams.length}</h3><p>exámenes hechos</p></div>
        <div className="card"><h3>{lastExam ? `${lastExam.score} / 15` : "—"}</h3><p>último examen</p></div>
      </div>
      <div className="progress-bar">
        <div style={{ width: `${Math.round((lessonsDone / LESSONS.length) * 100)}%` }} />
      </div>
      <p>{Math.round((lessonsDone / LESSONS.length) * 100)}% de la escuela completada.</p>
      <h3>Historial</h3>
      {results.length === 0 && <p className="muted">Aún no hay resultados. Completa una lección o haz un examen.</p>}
      <ul>
        {results.slice(-20).reverse().map((r) => (
          <li key={r.id}>
            {r.kind === "lesson" ? "Lección" : r.kind === "exam" ? "Examen" : "Práctica"} — {r.lessonKey}
            {r.score !== null ? ` — ${r.score} puntos` : ""} · {fmtDate(r.createdAt)}
          </li>
        ))}
      </ul>
      <button
        className="btn-ghost"
        onClick={async () => {
          if (!window.confirm("¿Borrar todo tu avance? Tu perfil se conserva.")) return;
          await api.clearResults(student.id);
          onClear();
        }}
      >
        Borrar mi avance
      </button>
    </section>
  );
}

// ---------------- Inscripción / acceso ----------------

function AccessView({
  state,
  onAccess,
  onNotice,
}: {
  state: SaleState | null;
  onAccess: (code: string, kind: string, expiresAt: string | null) => void;
  onNotice: (msg: string) => void;
}) {
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const [studentName, setStudentName] = useState("");
  const [kind, setKind] = useState<"class" | "monthly" | "annual">("monthly");
  const [method, setMethod] = useState<"spei" | "stripe">("spei");
  const [folio, setFolio] = useState("");
  const [folioEmail, setFolioEmail] = useState("");
  const [report, setReport] = useState<{ folio: string; amount: number; message: string; clabe: string | null; stripeLink: string | null } | null>(null);
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const monthly = state?.prices.monthly ?? 249;
  const annual = state?.prices.annual ?? 1999;
  const classPrice = state?.prices.class ?? 240;

  // En cuanto se confirma el pago, el código aparece aquí mismo en
  // pantalla: nadie tiene que ir a buscarlo al correo.
  useEffect(() => {
    if (!report || confirmedCode) return;
    let alive = true;
    const check = async () => {
      try {
        const r = await api.paymentStatus(report.folio, email.trim());
        if (alive && r.status === "confirmed" && r.accessCode) setConfirmedCode(r.accessCode);
      } catch {
        // sigue revisando
      }
    };
    void check();
    const t = setInterval(check, 8000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [report, confirmedCode, email]);

  return (
    <section className="section">
      <h2>Inscripción y acceso</h2>

      <h3>Ya tengo mi código</h3>
      <label>
        Código de acceso (6 dígitos)
        <input value={code} onChange={(e) => setCode(e.target.value.trim())} placeholder="000000" maxLength={6} />
      </label>
      <button
        className="btn-primary"
        disabled={code.length !== 6}
        onClick={async () => {
          setError("");
          try {
            const r = await api.checkAccess(code);
            if (r.access) onAccess(code, r.kind, r.expiresAt ?? null);
            else onNotice("Tu código venció. Renueva tu mensualidad o compra otra clase.");
          } catch (e) {
            setError((e as Error).message);
          }
        }}
      >
        Entrar a la escuela
      </button>
      {error && <p className="error">{error}</p>}

      <h3>Quiero inscribirme</h3>
      {!state?.saleMode && (
        <p className="notice">
          El pago en línea se activa pronto. Mientras tanto, inscríbete por WhatsApp al 998 183 8125 y te damos tu código.
        </p>
      )}
      <p className="notice">Elige tu plan y paga por transferencia o tarjeta. Tu código aparece aquí mismo en cuanto se confirme tu pago.</p>
      <div className="plan-picker">
        <label className="option">
          <input type="radio" checked={kind === "monthly"} onChange={() => setKind("monthly")} />
          Mensualidad — ${monthly} MXN/mes, toda la escuela, prueba gratis de 24 h
        </label>
        <label className="option">
          <input type="radio" checked={kind === "annual"} onChange={() => setKind("annual")} />
          Año completo — ${annual} MXN/año por niño, toda la escuela
        </label>
        <label className="option">
          <input type="radio" checked={kind === "class"} onChange={() => setKind("class")} />
          Clase suelta — ${classPrice} MXN, una hora, código con 24 h
        </label>
      </div>
      <label>Tu correo (ahí también te mandamos tu código)<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@correo.com" /></label>
      <label>Nombre del alumno<input value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Nombre del alumno" /></label>
      <div className="plan-picker">
        <label className="option">
          <input type="radio" checked={method === "spei"} onChange={() => setMethod("spei")} />
          Pagar por transferencia
        </label>
        <label className="option">
          <input type="radio" checked={method === "stripe"} onChange={() => setMethod("stripe")} />
          Pagar con tarjeta
        </label>
      </div>
      {method === "spei" ? (
        <div className="answer-box">
          <p><strong>Transfiere ${kind === "monthly" ? monthly : kind === "annual" ? annual : classPrice} MXN a esta CLABE (Spin):</strong></p>
          {state?.clabe ? (
            <>
              <p style={{ fontSize: "1.35rem", fontWeight: 700, letterSpacing: "0.04em", wordBreak: "break-all" }}>{state.clabe}</p>
              <button
                className="btn-ghost"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(state.clabe ?? "");
                    onNotice("CLABE copiada. Pégala en tu banco.");
                  } catch {
                    onNotice("Copia la CLABE con el dedo, dejándola presionada.");
                  }
                }}
              >
                Copiar CLABE
              </button>
            </>
          ) : (
            <p>Pide la CLABE por WhatsApp al 998 183 8125.</p>
          )}
          <p>En el concepto pon solo esta palabra: <strong>patria</strong></p>
        </div>
      ) : (
        <div className="answer-box">
          <p><strong>Paga ${kind === "monthly" ? monthly : kind === "annual" ? annual : classPrice} MXN con tu tarjeta.</strong></p>
          <p>Toca el botón y pon tu tarjeta en la página segura de Stripe. Al terminar, regresa aquí y toca «Ya pagué».</p>
          {(kind === "monthly" ? state?.stripeLinkMonthly : kind === "annual" ? state?.stripeLinkAnnual : state?.stripeLinkClass) && (
            <p>
              <a
                className="btn-primary"
                href={(kind === "monthly" ? state?.stripeLinkMonthly : kind === "annual" ? state?.stripeLinkAnnual : state?.stripeLinkClass) ?? undefined}
                target="_blank"
                rel="noreferrer"
              >
                Pagar con tarjeta
              </a>
            </p>
          )}
        </div>
      )}
      <button
        className="btn-primary"
        disabled={busy || !state?.saleMode || !email.trim()}
        onClick={async () => {
          setError("");
          setBusy(true);
          try {
            const r = await api.reportPayment(email.trim(), studentName.trim(), kind, method);
            setReport({ folio: r.folio, amount: r.amount, message: r.message, clabe: r.clabe, stripeLink: r.stripeLink });
          } catch (e) {
            setError((e as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        {busy ? "Guardando…" : "Ya pagué, registrar mi pago"}
      </button>
      {report && !confirmedCode && (
        <div className="answer-box">
          <p><strong>Estamos revisando tu pago…</strong></p>
          <p>Tu código aparece aquí mismo en unos minutos, en cuanto se confirme. También te lo mandamos a tu correo. Tu folio es {report.folio}.</p>
        </div>
      )}
      {confirmedCode && (
        <div className="answer-box">
          <p><strong>¡Pago confirmado! Tu código es:</strong></p>
          <p style={{ fontSize: "2rem", fontWeight: 800, letterSpacing: "0.2em" }}>{confirmedCode}</p>
          <button
            className="btn-primary"
            onClick={async () => {
              try {
                const r = await api.checkAccess(confirmedCode);
                if (r.access) onAccess(confirmedCode, r.kind, r.expiresAt ?? null);
                else onNotice("Tu código venció. Renueva tu mensualidad o compra otra clase.");
              } catch (e) {
                setError((e as Error).message);
              }
            }}
          >
            Entrar a la escuela
          </button>
        </div>
      )}

      <h3>¿Ya pagaste? Revisa tu código aquí</h3>
      <label>Folio<input value={folio} onChange={(e) => setFolio(e.target.value.trim())} placeholder="PTR-..." /></label>
      <label>Correo<input type="email" value={folioEmail} onChange={(e) => setFolioEmail(e.target.value)} placeholder="tu@correo.com" /></label>
      <button
        className="btn-ghost"
        onClick={async () => {
          setError("");
          try {
            const r = await api.paymentStatus(folio, folioEmail.trim());
            if (r.status === "confirmed" && r.accessCode) {
              onNotice(`Tu pago está confirmado. Tu código es ${r.accessCode}.`);
            } else {
              onNotice(`Tu pago está: ${r.status === "pending" ? "pendiente de confirmación" : r.status}. Revisa en unos minutos o escríbenos por WhatsApp.`);
            }
          } catch (e) {
            setError((e as Error).message);
          }
        }}
      >
        Consultar
      </button>
    </section>
  );
}

// ---------------- Biblioteca virtual ----------------

function fmtSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

type TaskFolderView = {
  folder: { id: number; subject: string; topic: string; name: string; parentId: number | null };
  files: { id: number; name: string; mime: string; sizeBytes: number; createdAt: string }[];
};

function LibraryView({ hasAccess, code, onGo }: { hasAccess: boolean; code: string; onGo: (v: View) => void }) {
  const [folders, setFolders] = useState<TaskFolderView[]>([]);
  const [subject, setSubject] = useState<string>("todas");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!hasAccess) return;
    setLoading(true);
    api.listTasks(code || undefined)
      .then((r) => setFolders(r.folders))
      .catch((e) => setError((e as Error).message))
      .finally(() => setLoading(false));
  }, [hasAccess, code]);

  if (!hasAccess) {
    return (
      <section className="section">
        <h2>🔒 Biblioteca virtual</h2>
        <div className="lock-box">
          <p><strong>Esta biblioteca es para alumnos con pago activo.</strong></p>
          <p>
            Aquí están los libros, tareas y actividades que tus maestros van cargando según lo que necesitas.
            Paga tu mensualidad ($249 MXN al mes), el año completo ($1,999 MXN) o una clase suelta ($240 MXN) y entra con tu código para leerlos.
          </p>
          <button className="btn-primary" onClick={() => onGo("inscripcion")}>Inscribirme — ver precios</button>
        </div>
      </section>
    );
  }

  const shown = subject === "todas" ? folders : folders.filter((f) => f.folder.subject === subject);
  const subjects = Array.from(new Set(folders.map((f) => f.folder.subject)));

  return (
    <section className="section">
      <h2>📚 Biblioteca virtual</h2>
      <p>Libros, tareas y actividades que tus maestros van cargando según lo que necesitas. Toca un archivo para descargarlo.</p>
      {loading && <p className="muted">Cargando la biblioteca…</p>}
      {error && <p className="error">{error}</p>}
      {subjects.length > 0 && (
        <div className="tabs">
          <button className={subject === "todas" ? "active" : ""} onClick={() => setSubject("todas")}>Todas</button>
          {subjects.map((s) => (
            <button key={s} className={subject === s ? "active" : ""} onClick={() => setSubject(s)}>
              {SUBJECT_NAMES[s as SubjectId] ?? s}
            </button>
          ))}
        </div>
      )}
      {shown.length === 0 && !loading && (
        <p className="notice">Aún no hay libros cargados. Tus maestros van subiendo libros y tareas según lo que necesites: vuelve pronto.</p>
      )}
      {shown.map(({ folder, files }) => (
        <div className="card" key={folder.id}>
          <h3>📁 {folder.name}</h3>
          <p className="muted">{SUBJECT_NAMES[folder.subject as SubjectId] ?? folder.subject}{folder.topic ? ` · ${folder.topic}` : ""}</p>
          {files.length === 0 && <p className="muted">Carpeta vacía por ahora.</p>}
          <ul>
            {files.map((f) => (
              <li key={f.id}>
                <a href={`/api/tasks/files/${f.id}/download?code=${encodeURIComponent(code)}`} target="_blank" rel="noreferrer">
                  {f.name}
                </a>{" "}
                <span className="muted">({fmtSize(f.sizeBytes)} · {fmtDate(f.createdAt)})</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

// ---------------- Laboratorio virtual (100% interactivo) ----------------

function LabView({ hasAccess, onGo }: { hasAccess: boolean; onGo: (v: View) => void }) {
  if (!hasAccess) {
    return (
      <section className="section">
        <h2>🔒 Laboratorio virtual</h2>
        <div className="lock-box">
          <p><strong>El laboratorio es para alumnos con pago activo.</strong></p>
          <p>
            Aquí haces experimentos de ciencias tú mismo: mueves las variables, ejecutas cada paso y ves el resultado.
            Paga tu mensualidad ($249 MXN al mes), el año completo ($1,999 MXN) o una clase suelta ($240 MXN) y entra con tu código para experimentar.
          </p>
          <button className="btn-primary" onClick={() => onGo("inscripcion")}>Inscribirme — ver precios</button>
        </div>
      </section>
    );
  }
  return (
    <section className="section">
      <h2>🧪 Laboratorio virtual</h2>
      <p>
        Aquí no solo ves el experimento: tú lo haces. Mueve las variables, ejecuta cada paso y anota lo que pasa.
        Cada experimento tiene pasos numerados: complétalos en orden y el laboratorio te muestra el resultado.
      </p>
      <PendulumExperiment />
      <CircuitExperiment />
      <DensityExperiment />
      <PlantExperiment />
    </section>
  );
}

function ExperimentCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card lab-card">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

function Step({ n, text, done }: { n: number; text: string; done: boolean }) {
  return <p>{done ? "✓" : `${n}.`} {text}</p>;
}

/** Experimento 1: el péndulo. T = 2π√(L/g). */
function PendulumExperiment() {
  const [length, setLength] = useState(1);
  const [swinging, setSwinging] = useState(false);
  const [measured, setMeasured] = useState<string | null>(null);
  const g = 9.8;
  const period = 2 * Math.PI * Math.sqrt(length / g);
  return (
    <ExperimentCard title="Experimento 1 · El péndulo: ¿de qué depende el tiempo de una oscilación?">
      <Step n={1} text="Ajusta la longitud de la cuerda con el control de abajo." done />
      <label>
        Longitud de la cuerda: {length.toFixed(1)} m
        <input type="range" min={0.2} max={2} step={0.1} value={length} onChange={(e) => { setLength(Number(e.target.value)); setMeasured(null); }} />
      </label>
      <Step n={2} text="Suelta el péndulo y míralo oscilar." done={swinging} />
      <div className="lab-pendulum">
        <div className="lab-string" style={{ height: `${Math.round(length * 90)}px`, animationDuration: `${period.toFixed(2)}s`, animationPlayState: swinging ? "running" : "paused" }}>
          <div className="lab-bob" />
        </div>
      </div>
      <div className="voice-actions">
        <button className="btn-primary" onClick={() => { setSwinging(true); setMeasured(null); }}>▶ Soltar el péndulo</button>
        <button className="btn-ghost" onClick={() => setSwinging(false)}>⏸ Detener</button>
      </div>
      <Step n={3} text="Mide el tiempo de 10 oscilaciones y calcula el periodo." done={measured !== null} />
      <button
        className="btn-primary"
        disabled={!swinging}
        onClick={() => setMeasured(`10 oscilaciones tardaron ${(period * 10).toFixed(1)} segundos. El periodo es ${(period).toFixed(2)} s por oscilación.`)}
      >
        Medir 10 oscilaciones
      </button>
      {measured && <p className="answer-box">{measured}</p>}
      <p className="muted">
        Observación: el periodo depende solo de la longitud, no del peso. Con {length.toFixed(1)} m el periodo es {period.toFixed(2)} s.
        Prueba una cuerda más larga y verás que oscila más despacio.
      </p>
    </ExperimentCard>
  );
}

/** Experimento 2: circuito eléctrico, ley de Ohm. I = V/R, P = V·I. */
function CircuitExperiment() {
  const [voltage, setVoltage] = useState(6);
  const [resistance, setResistance] = useState(30);
  const [closed, setClosed] = useState(false);
  const current = voltage / resistance;
  const power = voltage * current;
  const brightness = Math.min(1, power / 3);
  return (
    <ExperimentCard title="Experimento 2 · Circuito eléctrico: la ley de Ohm">
      <Step n={1} text="Ajusta el voltaje de la pila y la resistencia del foco." done />
      <label>
        Voltaje de la pila: {voltage} V
        <input type="range" min={1} max={12} step={1} value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} />
      </label>
      <label>
        Resistencia: {resistance} Ω
        <input type="range" min={10} max={100} step={5} value={resistance} onChange={(e) => setResistance(Number(e.target.value))} />
      </label>
      <Step n={2} text="Cierra el circuito y mira cómo se enciende el foco." done={closed} />
      <div className="lab-circuit">
        <span className="lab-battery">🔋 {voltage} V</span>
        <span className="lab-wire">———</span>
        <span className="lab-bulb" style={{ opacity: closed ? 0.25 + brightness * 0.75 : 0.25, filter: closed ? `drop-shadow(0 0 ${Math.round(brightness * 18)}px gold)` : "none" }}>
          💡
        </span>
        <span className="lab-wire">———</span>
        <span className="lab-resistor">⏚ {resistance} Ω</span>
      </div>
      <div className="voice-actions">
        <button className="btn-primary" onClick={() => setClosed(true)}>⚡ Cerrar el circuito</button>
        <button className="btn-ghost" onClick={() => setClosed(false)}>Abrir el circuito</button>
      </div>
      <Step n={3} text="Lee el amperímetro y calcula la corriente con la ley de Ohm." done={closed} />
      {closed && (
        <div className="answer-box">
          <p><strong>Amperímetro: {current.toFixed(2)} A</strong></p>
          <p>Corriente I = V ÷ R = {voltage} ÷ {resistance} = {current.toFixed(2)} amperios.</p>
          <p>Potencia del foco: P = V × I = {power.toFixed(2)} watts. {power >= 2 ? "El foco brilla fuerte." : power >= 0.8 ? "El foco brilla poco." : "El foco apenas brilla."}</p>
          <p className="muted">Prueba: sube la resistencia y verás cómo baja la corriente. Sube el voltaje y verás cómo sube.</p>
        </div>
      )}
    </ExperimentCard>
  );
}

/** Experimento 3: densidad — ¿flota o se hunde? */
function DensityExperiment() {
  const liquids = [
    { id: "aceite", name: "Aceite", density: 0.9 },
    { id: "agua", name: "Agua", density: 1.0 },
    { id: "salada", name: "Agua salada", density: 1.03 },
    { id: "miel", name: "Miel", density: 1.4 },
  ] as const;
  const [liquid, setLiquid] = useState<(typeof liquids)[number]["id"]>("agua");
  const [objDensity, setObjDensity] = useState(0.8);
  const [dropped, setDropped] = useState(false);
  const liq = liquids.find((l) => l.id === liquid)!;
  const floats = objDensity < liq.density;
  return (
    <ExperimentCard title="Experimento 3 · ¿Flota o se hunde? La densidad manda">
      <Step n={1} text="Elige el líquido del vaso." done />
      <div className="tabs">
        {liquids.map((l) => (
          <button key={l.id} className={liquid === l.id ? "active" : ""} onClick={() => { setLiquid(l.id); setDropped(false); }}>
            {l.name} ({l.density} g/cm³)
          </button>
        ))}
      </div>
      <Step n={2} text="Ajusta la densidad del objeto que vas a soltar." done />
      <label>
        Densidad del objeto: {objDensity.toFixed(2)} g/cm³
        <input type="range" min={0.2} max={1.5} step={0.05} value={objDensity} onChange={(e) => { setObjDensity(Number(e.target.value)); setDropped(false); }} />
      </label>
      <Step n={3} text="Suelta el objeto en el vaso y observa." done={dropped} />
      <div className="lab-tube">
        <div className="lab-liquid" />
        <div className="lab-object" style={{ bottom: dropped ? (floats ? "62%" : "4%") : "88%" }}>●</div>
        <div className="lab-tube-label">{liq.name}</div>
      </div>
      <button className="btn-primary" onClick={() => setDropped(true)}>⬇ Soltar el objeto</button>
      {dropped && (
        <div className="answer-box">
          <p><strong>{floats ? "¡Flota!" : "¡Se hunde!"}</strong></p>
          <p>
            El objeto tiene {objDensity.toFixed(2)} g/cm³ y el {liq.name.toLowerCase()} tiene {liq.density} g/cm³.
            {floats
              ? " Como el objeto es menos denso que el líquido, flota."
              : " Como el objeto es más denso que el líquido, se hunde."}
          </p>
          <p className="muted">Prueba el mismo objeto en aceite y en miel: el resultado cambia porque cambia el líquido.</p>
        </div>
      )}
    </ExperimentCard>
  );
}

/** Experimento 4: la planta crece según luz y agua. */
function PlantExperiment() {
  const [light, setLight] = useState(6);
  const [water, setWater] = useState(200);
  const [day, setDay] = useState(0);
  const [height, setHeight] = useState(5);
  const [log, setLog] = useState<string[]>([]);
  const growOneDay = () => {
    // Crecimiento óptimo con 6–8 h de luz y 200–300 ml de agua; fuera de ahí crece menos o se marchita.
    const lightFactor = light >= 6 && light <= 8 ? 1 : light < 3 || light > 10 ? 0.2 : 0.6;
    const waterFactor = water >= 150 && water <= 300 ? 1 : water < 50 || water > 450 ? 0.2 : 0.6;
    const growth = 1.2 * lightFactor * waterFactor;
    const next = Math.max(2, height + growth - (lightFactor < 0.5 || waterFactor < 0.5 ? 0.4 : 0));
    const note =
      lightFactor < 0.5 && waterFactor < 0.5
        ? "Creció poco: le falta luz y agua."
        : lightFactor < 0.5
          ? "Creció poco: le falta luz."
          : waterFactor < 0.5
            ? "Creció poco: le falta agua (o tiene demasiada)."
            : "Creció bien: buena luz y buena agua.";
    setHeight(next);
    setDay((d) => d + 1);
    setLog((l) => [...l, `Día ${day + 1}: ${next.toFixed(1)} cm — ${note}`]);
  };
  return (
    <ExperimentCard title="Experimento 4 · ¿Qué necesita una planta para crecer?">
      <Step n={1} text="Ajusta cuánta luz y cuánta agua le das a tu planta cada día." done />
      <label>
        Luz: {light} horas al día
        <input type="range" min={0} max={12} step={1} value={light} onChange={(e) => setLight(Number(e.target.value))} />
      </label>
      <label>
        Agua: {water} ml al día
        <input type="range" min={0} max={500} step={50} value={water} onChange={(e) => setWater(Number(e.target.value))} />
      </label>
      <Step n={2} text="Avanza un día a la vez y mide tu planta." done={day > 0} />
      <div className="lab-plant">
        <div className="lab-plant-pot">🪴</div>
        <div className="lab-plant-stem" style={{ height: `${Math.min(120, Math.round(height * 6))}px` }}>🌱</div>
        <p>Altura: {height.toFixed(1)} cm · Día {day}</p>
      </div>
      <div className="voice-actions">
        <button className="btn-primary" onClick={growOneDay} disabled={day >= 7}>☀️ Avanzar un día</button>
        <button className="btn-ghost" onClick={() => { setDay(0); setHeight(5); setLog([]); }}>↺ Volver a sembrar</button>
      </div>
      {log.length > 0 && (
        <div className="answer-box">
          <h4>Tu bitácora</h4>
          {log.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
          {day >= 7 && <p><strong>Experimento terminado.</strong> ¿Con qué luz y agua creció más? Prueba otra combinación y compara.</p>}
        </div>
      )}
    </ExperimentCard>
  );
}

// ---------------- Panel de profes ----------------

type TeacherSession = { token: string; username: string; name: string; subject: string };

function TeacherPanelView() {
  const [username, setUsername] = useState("");
  const [pin, setPin] = useState("");
  const [session, setSession] = useState<TeacherSession | null>(() => {
    try {
      const raw = localStorage.getItem("cpl-teacher");
      return raw ? (JSON.parse(raw) as TeacherSession) : null;
    } catch {
      return null;
    }
  });
  const [folders, setFolders] = useState<TaskFolderView[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [newFolderTopic, setNewFolderTopic] = useState("");
  const [newFolderSubject, setNewFolderSubject] = useState("");
  const [renameId, setRenameId] = useState<number | null>(null);
  const [renameName, setRenameName] = useState("");

  const loadFolders = useCallback(async (token: string) => {
    try {
      const r = await api.listTasks(undefined, token);
      setFolders(r.folders);
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);

  useEffect(() => {
    if (session) void loadFolders(session.token);
  }, [session, loadFolders]);

  const login = async () => {
    setError("");
    setBusy(true);
    try {
      const r = await api.teacherLogin(username.trim(), pin);
      const s: TeacherSession = { token: r.token, username: r.teacher.username, name: r.teacher.name, subject: r.teacher.subject };
      setSession(s);
      localStorage.setItem("cpl-teacher", JSON.stringify(s));
      await loadFolders(s.token);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const logout = () => {
    setSession(null);
    setFolders([]);
    localStorage.removeItem("cpl-teacher");
  };

  if (!session) {
    return (
      <section className="section">
        <h2>Panel de profes</h2>
        <p>Si eres profesor del Colegio Patria en Línea, entra con tu usuario y tu PIN. Tu cuenta te la crea el director de la escuela.</p>
        <label>
          Usuario
          <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="tu usuario" autoComplete="username" />
        </label>
        <label>
          PIN
          <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="tu PIN" inputMode="numeric" />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn-primary" disabled={busy || username.trim().length < 3 || pin.length < 4} onClick={login}>
          {busy ? "Entrando…" : "Entrar como profesor"}
        </button>
      </section>
    );
  }

  const subject = newFolderSubject || session.subject;

  const upload = async (folderId: number, file: File) => {
    setError("");
    try {
      const buf = await file.arrayBuffer();
      let binary = "";
      const bytes = new Uint8Array(buf);
      for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]!);
      await api.uploadFile(session.token, folderId, file.name, file.type || "application/octet-stream", btoa(binary));
      await loadFolders(session.token);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <section className="section">
      <h2>Panel de profes — {session.name}</h2>
      <p className="muted">Usuario: {session.username} · Materia: {SUBJECT_NAMES[session.subject as SubjectId] ?? session.subject}</p>
      <button className="btn-ghost" onClick={logout}>Salir</button>
      {error && <p className="error">{error}</p>}

      <h3>Crear carpeta (como en Drive)</h3>
      <label>
        Nombre de la carpeta
        <input value={newFolderName} onChange={(e) => setNewFolderName(e.target.value)} placeholder="Ej. Tareas de fracciones" />
      </label>
      <label>
        Tema
        <input value={newFolderTopic} onChange={(e) => setNewFolderTopic(e.target.value)} placeholder="Tema (opcional)" />
      </label>
      <label>
        Materia
        <select value={subject} onChange={(e) => setNewFolderSubject(e.target.value)}>
          {(Object.keys(SUBJECT_NAMES) as SubjectId[]).map((s) => (
            <option key={s} value={s}>{SUBJECT_NAMES[s]}</option>
          ))}
        </select>
      </label>
      <button
        className="btn-primary"
        disabled={!newFolderName.trim()}
        onClick={async () => {
          try {
            await api.createFolder(session.token, newFolderName.trim(), subject, newFolderTopic.trim());
            setNewFolderName("");
            setNewFolderTopic("");
            await loadFolders(session.token);
          } catch (e) {
            setError((e as Error).message);
          }
        }}
      >
        Crear carpeta
      </button>

      <h3>Mis carpetas y archivos</h3>
      {folders.length === 0 && <p className="notice">Aún no tienes carpetas. Crea tu primera carpeta para subir tareas, actividades o libros para tus alumnos.</p>}
      {folders.map(({ folder, files }) => (
        <div className="card" key={folder.id}>
          <h3>📁 {folder.name}</h3>
          <p className="muted">{SUBJECT_NAMES[folder.subject as SubjectId] ?? folder.subject}{folder.topic ? ` · ${folder.topic}` : ""}</p>
          {renameId === folder.id ? (
            <div>
              <input value={renameName} onChange={(e) => setRenameName(e.target.value)} placeholder="Nuevo nombre" />
              <button
                className="btn-primary"
                onClick={async () => {
                  await api.renameFolder(session.token, folder.id, renameName.trim());
                  setRenameId(null);
                  await loadFolders(session.token);
                }}
              >
                Guardar nombre
              </button>
            </div>
          ) : (
            <div className="voice-actions">
              <button className="btn-ghost" onClick={() => { setRenameId(folder.id); setRenameName(folder.name); }}>Renombrar</button>
              <button
                className="btn-ghost"
                onClick={async () => {
                  if (!window.confirm(`¿Eliminar la carpeta «${folder.name}» y todos sus archivos?`)) return;
                  await api.deleteFolder(session.token, folder.id);
                  await loadFolders(session.token);
                }}
              >
                Eliminar carpeta
              </button>
            </div>
          )}
          <label>
            Subir archivo a esta carpeta (máx. 5 MB)
            <input
              type="file"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) await upload(folder.id, f);
                e.target.value = "";
              }}
            />
          </label>
          {files.length === 0 && <p className="muted">Sin archivos todavía.</p>}
          <ul>
            {files.map((f) => (
              <li key={f.id}>
                <a href={`/api/tasks/files/${f.id}/download?token=${encodeURIComponent(session.token)}`} target="_blank" rel="noreferrer">
                  {f.name}
                </a>{" "}
                <span className="muted">({fmtSize(f.sizeBytes)})</span>{" "}
                <button
                  className="btn-ghost"
                  onClick={async () => {
                    const name = window.prompt("Nuevo nombre del archivo:", f.name);
                    if (name && name.trim() && name.trim() !== f.name) {
                      await api.renameFile(session.token, f.id, name.trim());
                      await loadFolders(session.token);
                    }
                  }}
                >
                  Renombrar
                </button>{" "}
                <button
                  className="btn-ghost"
                  onClick={async () => {
                    if (!window.confirm(`¿Eliminar «${f.name}»?`)) return;
                    await api.deleteFile(session.token, f.id);
                    await loadFolders(session.token);
                  }}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

// Cuentas de profesores: solo el creador las crea y las borra.
function TeacherAccountsView({ pin }: { pin: string }) {
  const [teachers, setTeachers] = useState<{ id: number; username: string; name: string; subject: string; createdAt: string }[]>([]);
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [subject, setSubject] = useState<SubjectId>("matematicas");
  const [teacherPin, setTeacherPin] = useState("");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    try {
      const r = await api.listTeachers(pin);
      setTeachers(r.teachers);
    } catch (e) {
      setError((e as Error).message);
    }
  }, [pin]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div>
      <h3>Cuentas de profesores</h3>
      <p className="muted">Solo tú, como director general, creas las cuentas de los profes. Cada profe entra con su usuario y su PIN al Panel de profes y solo ve sus propias carpetas y archivos.</p>
      {teachers.length === 0 && <p className="muted">Aún no hay profesores registrados.</p>}
      <ul>
        {teachers.map((t) => (
          <li key={t.id}>
            <strong>{t.name}</strong> — usuario «{t.username}» · {SUBJECT_NAMES[t.subject as SubjectId] ?? t.subject}{" "}
            <button
              className="btn-ghost"
              onClick={async () => {
                if (!window.confirm(`¿Eliminar la cuenta de ${t.name} (@${t.username})? Sus carpetas y archivos también se borran.`)) return;
                await api.deleteTeacher(pin, t.id);
                await load();
              }}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
      <h4>Crear cuenta de profesor</h4>
      <label>
        Usuario
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="ej. cesar.espanol" />
      </label>
      <label>
        Nombre del profesor
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej. Prof. César Pérez" />
      </label>
      <label>
        Materia
        <select value={subject} onChange={(e) => setSubject(e.target.value as SubjectId)}>
          {(Object.keys(SUBJECT_NAMES) as SubjectId[]).map((s) => (
            <option key={s} value={s}>{SUBJECT_NAMES[s]}</option>
          ))}
        </select>
      </label>
      <label>
        PIN del profesor (mín. 4 dígitos)
        <input type="password" value={teacherPin} onChange={(e) => setTeacherPin(e.target.value)} placeholder="PIN para el profe" inputMode="numeric" />
      </label>
      {error && <p className="error">{error}</p>}
      {msg && <p className="notice">{msg}</p>}
      <button
        className="btn-primary"
        disabled={username.trim().length < 3 || name.trim().length < 2 || teacherPin.length < 4}
        onClick={async () => {
          setError("");
          setMsg("");
          try {
            await api.createTeacher(pin, username.trim(), name.trim(), subject, teacherPin);
            setUsername("");
            setName("");
            setTeacherPin("");
            setMsg(`Cuenta creada: ${name.trim()} entra con usuario «${username.trim()}» y su PIN.`);
            await load();
          } catch (e) {
            setError((e as Error).message);
          }
        }}
      >
        Crear cuenta de profesor
      </button>
    </div>
  );
}

// ---------------- Creador ----------------

function CreatorView({ onCreatorAccess }: { onCreatorAccess: (pin: string) => void }) {
  const [pin, setPin] = useState("");
  const [authed, setAuthed] = useState(false);
  const [stats, setStats] = useState<Awaited<ReturnType<typeof api.creatorStats>> | null>(null);
  const [error, setError] = useState("");
  const [clabe, setClabe] = useState("");
  const [linkClass, setLinkClass] = useState("");
  const [linkMonthly, setLinkMonthly] = useState("");
  const [whatsapp, setWhatsapp] = useState("9981838125");
  const [saleMode, setSaleMode] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [newPin, setNewPin] = useState("");
  const [isFirstPin, setIsFirstPin] = useState(false);

  const load = async (p: string) => {
    const s = await api.creatorStats(p);
    setStats(s);
    setSaleMode(s.saleMode);
  };

  useEffect(() => {
    api.state().then((s) => setIsFirstPin(!s.hasPin)).catch(() => undefined);
    // Entrada directa del fundador en su aparato, sin pedirle el PIN.
    const savedPin = localStorage.getItem("cpl-creator-pin");
    if (savedPin) {
      setPin(savedPin);
      load(savedPin)
        .then(() => {
          setAuthed(true);
          onCreatorAccess(savedPin);
        })
        .catch(() => localStorage.removeItem("cpl-creator-pin"));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="section">
      <h2>Panel del creador</h2>
      {!authed ? (
        <div>
          <p>Solo Salvador, el creador de la escuela. Entra con tu PIN de 4 dígitos o más.</p>
          {isFirstPin && <p className="notice">Aún no hay PIN. El primer PIN que pongas se convierte en tu PIN del creador. Guárdalo bien.</p>}
          <label>PIN<input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" inputMode="numeric" /></label>
          {error && <p className="error">{error}</p>}
          <button
            className="btn-primary"
            onClick={async () => {
              setError("");
              try {
                if (isFirstPin) {
                  await api.saveSaleSettings({ pin, whatsapp });
                  setIsFirstPin(false);
                }
                await load(pin);
                localStorage.setItem("cpl-creator-pin", pin);
                setAuthed(true);
                onCreatorAccess(pin);
              } catch (e) {
                setError((e as Error).message);
              }
            }}
          >
            Entrar
          </button>
        </div>
      ) : (
        stats && (
          <div>
            <div className="grid-3">
              <div className="card"><h3>{stats.students}</h3><p>alumnos</p></div>
              <div className="card"><h3>{stats.paymentsConfirmed} / {stats.paymentsTotal}</h3><p>pagos confirmados</p></div>
              <div className="card"><h3>{stats.paymentsPending}</h3><p>pagos pendientes</p></div>
            </div>

            <TeacherAccountsView pin={pin} />

            <h3>Pagos pendientes de confirmar</h3>
            {stats.pendingPayments.length === 0 && <p className="muted">No hay pagos pendientes.</p>}
            {stats.pendingPayments.map((p) => (
              <div className="card" key={p.folio}>
                <p><strong>{p.folio}</strong> — {p.email} ({p.studentName ?? "sin nombre"}) — {p.kind === "class" ? "Clase" : p.kind === "annual" ? "Anualidad" : "Mensualidad"} ${p.amount} — {p.method ?? "sin método"}</p>
                <button
                  className="btn-primary"
                  onClick={async () => {
                    const r = await api.decidePayment(pin, p.folio, "confirm");
                    alert(r.code ? `Confirmado. Código enviado al correo: ${r.code}` : "Confirmado.");
                    await load(pin);
                  }}
                >
                  Confirmar y mandar código
                </button>
                <button
                  className="btn-ghost"
                  onClick={async () => { await api.decidePayment(pin, p.folio, "reject"); await load(pin); }}
                >
                  Rechazar
                </button>
              </div>
            ))}

            {stats.unprocessedNotices.length > 0 && (
              <div>
                <h3>Avisos SPEI sin casar con un pago</h3>
                <p className="muted">Llegó el dinero pero no hay un solo pago pendiente con ese monto. Revisa el folio con el alumno.</p>
                {stats.unprocessedNotices.map((n, i) => (
                  <p key={i}>${n.amountMxn} de {n.senderName} — ref: {n.bankReference} — clave: {n.trackingKey}</p>
                ))}
              </div>
            )}

            <h3>Configuración de venta</h3>
            <label>CLABE Spin<input value={clabe} onChange={(e) => setClabe(e.target.value)} placeholder="CLABE para recibir transferencias" /></label>
            <label>Enlace de Stripe — clase ${"$240"}<input value={linkClass} onChange={(e) => setLinkClass(e.target.value)} placeholder="https://buy.stripe.com/..." /></label>
            <label>Enlace de Stripe — mensualidad ${"$249"}<input value={linkMonthly} onChange={(e) => setLinkMonthly(e.target.value)} placeholder="https://buy.stripe.com/..." /></label>
            <label>WhatsApp<input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} /></label>
            <label className="option">
              <input type="checkbox" checked={saleMode} onChange={(e) => setSaleMode(e.target.checked)} />
              Modo venta encendido (la gente puede pagar en línea)
            </label>
            {savedMsg && <p className="notice">{savedMsg}</p>}
            <button
              className="btn-primary"
              onClick={async () => {
                try {
                  await api.saveSaleSettings({ pin, clabe, stripeLinkClass: linkClass, stripeLinkMonthly: linkMonthly, whatsapp, saleMode });
                  setSavedMsg("Configuración guardada.");
                  await load(pin);
                } catch (e) {
                  setError((e as Error).message);
                }
              }}
            >
              Guardar configuración
            </button>
            {error && <p className="error">{error}</p>}

            <h3>Cambiar PIN</h3>
            <label>Nuevo PIN<input type="password" value={newPin} onChange={(e) => setNewPin(e.target.value)} placeholder="Nuevo PIN (mín. 4 dígitos)" inputMode="numeric" /></label>
            <button
              className="btn-ghost"
              onClick={async () => {
                // Cambiar el PIN es guardar la configuración con un PIN nuevo:
                // se valida el PIN actual y se guarda el nuevo como hash.
                try {
                  const res = await fetch("/api/creator/sale-settings", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ pin, newPin }),
                  });
                  const data = await res.json();
                  if (!res.ok) throw new Error(data.error ?? "No se pudo cambiar el PIN.");
                  setPin(newPin);
                  setNewPin("");
                  setSavedMsg("PIN cambiado. Guárdalo bien.");
                } catch (e) {
                  setError((e as Error).message);
                }
              }}
            >
              Cambiar mi PIN
            </button>
          </div>
        )
      )}
    </section>
  );
}
