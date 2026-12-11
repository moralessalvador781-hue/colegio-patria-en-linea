// Colegio Patria en Línea — contenido de las 62 lecciones.
// Fuente: inventario de la app original (artifact.inspect 2026-12-11)
// + investigación de videos (research_notes/videos-clases-patria-20261211-1220).
//
// IDs DE VIDEO: los 62 son los EXACTOS de la app original (videos.ts),
// confirmados en INSPECTION-INVENTORY.md y re-verificados con oEmbed
// el 2026-12-11. Los textos de venta, el recorrido, el plan semanal y los
// saludos de los maestros también son los exactos de la app original.
//
// La voz de cada profe en la app original eran 67 MP3 pregrabados (dentro
// del artefacto, no exportables). En esta reconstrucción la voz es lectura
// en voz alta con speechSynthesis, con tono y ritmo distintos por maestro.

export type SubjectId = "matematicas" | "espanol" | "ciencias" | "historia" | "ingles";
export type Band = "f3" | "f4" | "f5" | "f6" | "prepa";

export interface LessonQuestion {
  q: string;
  options: [string, string, string];
  answer: number; // índice de la opción correcta
}

export interface Lesson {
  id: string;
  band: Band;
  level: "primaria" | "secundaria" | "preparatoria";
  gradeLabel: string;
  subject: SubjectId;
  title: string;
  videoId: string; // "" si está pendiente de confirmar
  videoPending?: boolean;
  videoTitle: string;
  channel: string;
  objective: string;
  paragraphs: [string, string];
  example: string;
  questions: [LessonQuestion, LessonQuestion, LessonQuestion];
}

export const SUBJECT_NAMES: Record<SubjectId, string> = {
  matematicas: "Matemáticas",
  espanol: "Español",
  ciencias: "Ciencias",
  historia: "Historia",
  ingles: "Inglés",
};

export const BAND_LABELS: Record<Band, string> = {
  f3: "1°–2° de primaria",
  f4: "3°–4° de primaria",
  f5: "5°–6° de primaria",
  f6: "Secundaria",
  prepa: "Preparatoria",
};

export interface Teacher {
  id: SubjectId;
  name: string;
  subject: SubjectId;
  greeting: string;
  specialty: string;
  topics: string[];
  pitch: number;
  rate: number;
  color: string;
}

export const TEACHERS: Teacher[] = [
  {
    id: "matematicas",
    name: "Valentina Ríos",
    subject: "matematicas",
    greeting: "Hola, soy la profesora Valentina. Pregúntame cualquier duda de matemáticas y la resolvemos paso a paso, con ejemplos claros.",
    specialty: "Especialista en aritmética, álgebra, geometría y probabilidad, de primaria a preparatoria.",
    topics: ["Sumas, restas y tablas", "Fracciones y porcentajes", "Álgebra y ecuaciones", "Geometría y Pitágoras", "Funciones y probabilidad"],
    pitch: 1.1,
    rate: 0.95,
    color: "#1e3a5f",
  },
  {
    id: "espanol",
    name: "Andrés Cabrera",
    subject: "espanol",
    greeting: "Hola, soy el profesor Andrés. Te ayudo a leer mejor, escribir con claridad y entender cualquier texto.",
    specialty: "Especialista en lectura, redacción, gramática, ortografía y literatura mexicana e hispanoamericana.",
    topics: ["Comprensión de lectura", "Redacción y ensayo", "Gramática y ortografía", "Argumentación y debate", "Literatura"],
    pitch: 0.9,
    rate: 0.95,
    color: "#7a5c00",
  },
  {
    id: "ciencias",
    name: "Mariana Solís",
    subject: "ciencias",
    greeting: "Hola, soy la profesora Mariana. Pregúntame de biología, física o química y lo vemos con calma y con ejemplos.",
    specialty: "Especialista en biología, física y química, con explicaciones sencillas y ejemplos de la vida diaria.",
    topics: ["Seres vivos y célula", "Cuerpo humano y salud", "Fuerza, energía y ondas", "Materia, átomos y reacciones", "Sistema solar y ecosistemas"],
    pitch: 1.2,
    rate: 1,
    color: "#14532d",
  },
  {
    id: "historia",
    name: "Tomás Herrera",
    subject: "historia",
    greeting: "Hola, soy el profesor Tomás. Te explico la historia de México y la geografía como una historia que se entiende y se recuerda.",
    specialty: "Especialista en historia de México, geografía, civismo y sociedad contemporánea.",
    topics: ["México prehispánico", "Independencia y Revolución", "Geografía de México", "Población y migración", "Derechos y sociedad"],
    pitch: 0.8,
    rate: 0.9,
    color: "#7c2d12",
  },
  {
    id: "ingles",
    name: "Emily Carter",
    subject: "ingles",
    greeting: "Hi! Soy la teacher Emily. Pregúntame en español o en inglés y practicamos juntos, sin miedo a equivocarte.",
    specialty: "Especialista en inglés comunicativo: vocabulario, gramática, lectura y conversación, de básico a avanzado.",
    topics: ["Vocabulario diario", "Presente, pasado y futuro", "Comparativos y condicionales", "Lectura en inglés", "Conversación práctica"],
    pitch: 1.15,
    rate: 0.95,
    color: "#4c1d95",
  },
];

export interface TourStep {
  title: string;
  text: string;
  text2?: string;
  bullets?: string[];
  chips?: string[];
}

export const TOUR_STEPS: TourStep[] = [
  {
    title: "Bienvenido al Colegio Patria en Línea",
    text: "Aquí estudias primaria, secundaria y preparatoria 100% en línea, a tu ritmo, desde tu teléfono o tu computadora, sin salir de casa.",
    text2: "Este recorrido te explica en unos pasos cómo funciona la escuela. Puedes saltarlo cuando quieras y volver a verlo después desde el menú.",
  },
  {
    title: "Los niveles: primaria, secundaria y preparatoria",
    text: "La escuela cubre toda la educación básica y la preparatoria, grado por grado:",
    chips: ["Primaria · 1° a 6° grado", "Secundaria · 1° a 3° grado", "Preparatoria · Semestres 1 a 6"],
    text2: "Eliges tu grado y entras a tu salón, con tus lecciones por materia y tu plan semanal de clases, de lunes a viernes.",
  },
  {
    title: "Las materias y tus maestros",
    text: "Estudias las materias de siempre, y cada materia tiene su maestro virtual especializado, con su propia voz, al que le puedes preguntar tus dudas en cualquier momento:",
    chips: ["Matemáticas · Valentina Ríos", "Español · Andrés Cabrera", "Ciencias · Mariana Solís", "Historia y Geografía · Tomás Herrera", "Inglés · Emily Carter"],
  },
  {
    title: "Lecciones con video y voz",
    text: "Cada lección es corta y clara, y trae todo junto:",
    bullets: [
      "Video de clase en español, explicado paso a paso.",
      "La voz de tu maestro: un botón para escuchar la lección leída en voz alta en español, con reproducir, pausar y detener.",
      "Ejercicios con respuesta al momento, para practicar lo aprendido.",
      "Tu maestro de la materia, listo para responder tus dudas de la clase.",
    ],
    chips: ["Matemáticas", "Español", "Ciencias", "Historia", "Inglés"],
  },
  {
    title: "Exámenes de preparación y tu avance",
    text: "Para llegar seguro a tus exámenes, la escuela trae práctica tipo examen y simulacros por grado con preguntas de todas las materias, como en un examen de verdad.",
    text2: "Cada clase, práctica y examen que terminas se guarda en tu avance, para que veas cuánto has progresado en cada materia.",
  },
  {
    title: "Colegiaturas",
    text: "Tú eliges cómo estudiar:",
    bullets: [
      "$849 MXN al mes — Toda la escuela: todos los niveles, materias, maestros, videos, voces y exámenes. Al entrar empieza tu prueba gratis de 24 horas.",
      "$240 MXN por clase — Una clase suelta de una hora, clase por clase. Al entrar tienes 24 horas para tomarla.",
    ],
    text2: "Pagas con tarjeta o transferencia y tu código de acceso te llega por correo. Desde 4 clases al mes, te conviene la mensualidad.",
  },
];

// Plan semanal por grado (de la app original): una clase por día,
// de lunes a viernes. Clave: p1–p6 primaria, s1–s3 secundaria, pre1–pre6 prepa.
export type GradeKey = "p1" | "p2" | "p3" | "p4" | "p5" | "p6" | "s1" | "s2" | "s3" | "pre1" | "pre2" | "pre3" | "pre4" | "pre5" | "pre6";

export const GRADE_LABELS: Record<GradeKey, string> = {
  p1: "1° de primaria", p2: "2° de primaria", p3: "3° de primaria", p4: "4° de primaria", p5: "5° de primaria", p6: "6° de primaria",
  s1: "1° de secundaria", s2: "2° de secundaria", s3: "3° de secundaria",
  pre1: "Prepa · Semestre 1", pre2: "Prepa · Semestre 2", pre3: "Prepa · Semestre 3",
  pre4: "Prepa · Semestre 4", pre5: "Prepa · Semestre 5", pre6: "Prepa · Semestre 6",
};

export const WEEKLY_PLAN: Record<GradeKey, [string, string, string, string, string]> = {
  p1: ["f3-matematicas-1", "f3-espanol-2", "f3-ciencias-1", "f3-historia-2", "f3-ingles-1"],
  p2: ["f3-matematicas-2", "f3-espanol-3", "f3-ciencias-2", "f3-historia-1", "f3-ingles-2"],
  p3: ["f4-matematicas-3", "f4-espanol-1", "f4-ciencias-1", "f4-historia-2", "f4-ingles-1"],
  p4: ["f4-matematicas-1", "f4-espanol-2", "f4-ciencias-2", "f4-historia-1", "f4-ingles-2"],
  p5: ["f5-matematicas-2", "f5-espanol-3", "f5-ciencias-1", "f5-historia-2", "f5-ingles-1"],
  p6: ["f5-matematicas-3", "f5-espanol-1", "f5-ciencias-2", "f5-historia-1", "f5-ingles-2"],
  s1: ["f6-matematicas-1", "f6-espanol-2", "f6-ciencias-3", "f6-historia-2", "f6-ingles-1"],
  s2: ["f6-matematicas-2", "f6-espanol-3", "f6-ciencias-1", "f6-historia-1", "f6-ingles-2"],
  s3: ["f6-matematicas-3", "f6-espanol-1", "f6-ciencias-2", "f6-historia-2", "f6-ingles-1"],
  pre1: ["prepa-matematicas-1", "prepa-espanol-2", "prepa-ciencias-3", "prepa-historia-2", "prepa-ingles-1"],
  pre2: ["prepa-matematicas-2", "prepa-espanol-3", "prepa-ciencias-1", "prepa-historia-1", "prepa-ingles-2"],
  pre3: ["prepa-matematicas-3", "prepa-espanol-1", "prepa-ciencias-2", "prepa-historia-2", "prepa-ingles-1"],
  pre4: ["prepa-matematicas-1", "prepa-espanol-2", "prepa-ciencias-3", "prepa-historia-1", "prepa-ingles-2"],
  pre5: ["prepa-matematicas-2", "prepa-espanol-3", "prepa-ciencias-1", "prepa-historia-2", "prepa-ingles-1"],
  pre6: ["prepa-matematicas-3", "prepa-espanol-1", "prepa-ciencias-2", "prepa-historia-1", "prepa-ingles-2"],
};

export const LESSONS: Lesson[] = [
  // ---------- 1°–2° primaria (f3) ----------
  {
    id: "f3-matematicas-1", band: "f3", level: "primaria", gradeLabel: "1°–2° de primaria", subject: "matematicas",
    title: "Sumar hasta el 20",
    videoId: "oexd_Dfic_Q", videoTitle: "Aprendiendo a sumar. La suma", channel: "Happy Learning Español",
    objective: "Aprender a sumar números hasta el 20 juntando cantidades.",
    paragraphs: [
      "Sumar es juntar dos cantidades para saber cuántas hay en total. Si tienes 6 canicas y te dan 4 más, juntas 6 + 4 y tienes 10 canicas.",
      "Para sumar hasta el 20 puedes usar tus dedos, dibujar palitos o contar en voz alta. Empieza por el número más grande y cuenta hacia adelante.",
    ],
    example: "8 + 7 = 15: empieza en 8 y cuenta 7 más: 9, 10, 11, 12, 13, 14, 15.",
    questions: [
      { q: "¿Cuánto es 6 + 4?", options: ["9", "10", "11"], answer: 1 },
      { q: "Si tienes 9 dulces y te dan 5 más, ¿cuántos tienes?", options: ["13", "14", "15"], answer: 1 },
      { q: "¿Qué significa sumar?", options: ["Quitar cosas", "Juntar cantidades", "Repartir cosas"], answer: 1 },
    ],
  },
  {
    id: "f3-matematicas-2", band: "f3", level: "primaria", gradeLabel: "1°–2° de primaria", subject: "matematicas",
    title: "Restar quitando",
    videoId: "t3aZLhgp9DU", videoTitle: "Resta fácil para niños", channel: "¿Y eso pa' qué sirve?",
    objective: "Aprender a restar quitando una cantidad de otra.",
    paragraphs: [
      "Restar es quitar una parte de una cantidad para saber cuánto queda. Si tienes 12 galletas y te comes 5, haces 12 − 5 y te quedan 7 galletas.",
      "Para restar puedes contar hacia atrás desde el número grande, o usar tus dedos: levanta 12 dedos imaginarios y baja 5, los que quedan arriba son el resultado.",
    ],
    example: "15 − 6 = 9: cuenta hacia atrás desde 15: 14, 13, 12, 11, 10, 9.",
    questions: [
      { q: "¿Cuánto es 10 − 4?", options: ["5", "6", "7"], answer: 1 },
      { q: "Si tienes 14 pesos y gastas 5, ¿cuánto te queda?", options: ["8", "9", "10"], answer: 1 },
      { q: "¿Qué significa restar?", options: ["Juntar cantidades", "Quitar una parte", "Multiplicar"], answer: 1 },
    ],
  },
  {
    id: "f3-matematicas-3", band: "f3", level: "primaria", gradeLabel: "1°–2° de primaria", subject: "matematicas",
    title: "Decenas y unidades",
    videoId: "vXwLqORIgFM", videoTitle: "Definición de decena para niños de primaria", channel: "Mundo Primaria",
    objective: "Entender que una decena son 10 unidades.",
    paragraphs: [
      "Los números se forman con decenas y unidades. Una decena es un grupo de 10. El número 23 tiene 2 decenas (20) y 3 unidades (3).",
      "El primer dígito de un número de dos cifras dice cuántas decenas hay, y el segundo dice cuántas unidades. Por eso 40 son 4 decenas y 0 unidades.",
    ],
    example: "El número 17 tiene 1 decena y 7 unidades: 10 + 7 = 17.",
    questions: [
      { q: "¿Cuántas unidades tiene una decena?", options: ["5", "10", "100"], answer: 1 },
      { q: "El número 25 tiene 2 decenas y…", options: ["2 unidades", "5 unidades", "7 unidades"], answer: 1 },
      { q: "¿Cuánto es 3 decenas?", options: ["3", "13", "30"], answer: 2 },
    ],
  },
  {
    id: "f3-espanol-1", band: "f3", level: "primaria", gradeLabel: "1°–2° de primaria", subject: "espanol",
    title: "Vocales y sílabas",
    videoId: "EbY38O4bm0I", videoTitle: "Aprende las sílabas MA ME MI MO MU y PA PE PI PO PU", channel: "El ABCgato",
    objective: "Reconocer las vocales y formar sílabas con consonantes.",
    paragraphs: [
      "Las vocales son a, e, i, o, u. Son los sonidos más fuertes de las palabras: sin vocales no se puede pronunciar nada.",
      "Una sílaba es un pedacito de palabra que se dice de un solo golpe de voz. Cuando juntas una consonante con una vocal formas una sílaba: ma, me, mi, mo, mu.",
    ],
    example: "La palabra «mamá» tiene dos sílabas: ma-má. La palabra «sol» tiene una: sol.",
    questions: [
      { q: "¿Cuáles son las vocales?", options: ["a, e, i, o, u", "b, c, d, f, g", "m, n, p, s, t"], answer: 0 },
      { q: "¿Cuántas sílabas tiene «mesa»?", options: ["1", "2", "3"], answer: 1 },
      { q: "La sílaba «pa» está formada por…", options: ["Dos vocales", "Una consonante y una vocal", "Dos consonantes"], answer: 1 },
    ],
  },
  {
    id: "f3-espanol-2", band: "f3", level: "primaria", gradeLabel: "1°–2° de primaria", subject: "espanol",
    title: "Sustantivos: nombrar el mundo",
    videoId: "p0eyWoajuP8", videoTitle: "El sustantivo y sus clases", channel: "Happy Learning Español",
    objective: "Identificar los sustantivos, las palabras que nombran cosas, personas y lugares.",
    paragraphs: [
      "El sustantivo es la palabra que nombra personas, animales, cosas o lugares. «Perro», «mesa», «María» y «México» son sustantivos.",
      "Hay sustantivos comunes, que nombran en general (perro, ciudad), y sustantivos propios, que nombran a uno en especial y se escriben con mayúscula (Firulais, México).",
    ],
    example: "En «El gato duerme en la casa», los sustantivos son «gato» y «casa».",
    questions: [
      { q: "¿Cuál es un sustantivo?", options: ["Correr", "Perro", "Rápido"], answer: 1 },
      { q: "¿Cómo se escribe un sustantivo propio?", options: ["Con minúscula", "Con mayúscula", "Con números"], answer: 1 },
      { q: "¿Cuál es un sustantivo común?", options: ["México", "María", "Ciudad"], answer: 2 },
    ],
  },
  {
    id: "f3-espanol-3", band: "f3", level: "primaria", gradeLabel: "1°–2° de primaria", subject: "espanol",
    title: "La oración y el punto",
    videoId: "8G_1x2F5AJs", videoTitle: "Mayúscula y punto final en la oración", channel: "Repositorio Vídeos SEDUC",
    objective: "Escribir oraciones que empiecen con mayúscula y terminen con punto.",
    paragraphs: [
      "Una oración dice una idea completa. Siempre empieza con mayúscula y termina con punto. «El sol brilla.» es una oración completa.",
      "El punto final marca que la idea terminó. Después del punto, la siguiente oración vuelve a empezar con mayúscula.",
    ],
    example: "«Me gusta el helado. Es de fresa.» Son dos oraciones: cada una empieza con mayúscula y termina con punto.",
    questions: [
      { q: "¿Con qué empieza una oración?", options: ["Con minúscula", "Con mayúscula", "Con un número"], answer: 1 },
      { q: "¿Con qué termina una oración?", options: ["Con una coma", "Con un punto", "Con una pregunta"], answer: 1 },
      { q: "¿Cuál es una oración completa?", options: ["El perro", "Corre rápido", "El perro corre."], answer: 2 },
    ],
  },
  {
    id: "f3-ciencias-1", band: "f3", level: "primaria", gradeLabel: "1°–2° de primaria", subject: "ciencias",
    title: "Seres vivos y no vivos",
    videoId: "2h4HPvrtE8Y", videoTitle: "Seres vivos y seres no vivos", channel: "Julieth Murcia Sarria",
    objective: "Distinguir los seres vivos de los seres no vivos.",
    paragraphs: [
      "Los seres vivos nacen, crecen, se alimentan, respiran, se reproducen y mueren. Las personas, los animales y las plantas son seres vivos.",
      "Los seres no vivos no hacen nada de eso: una piedra, una mesa o una nube no nacen ni crecen ni se alimentan.",
    ],
    example: "Un perro es un ser vivo: come, corre y crece. Una roca es un ser no vivo: no come ni crece.",
    questions: [
      { q: "¿Cuál es un ser vivo?", options: ["Una piedra", "Un árbol", "Una silla"], answer: 1 },
      { q: "¿Qué hacen los seres vivos?", options: ["Nacen y crecen", "Se quedan quietos siempre", "No necesitan comer"], answer: 0 },
      { q: "¿Cuál es un ser no vivo?", options: ["Un pez", "Un pájaro", "Una mesa"], answer: 2 },
    ],
  },
  {
    id: "f3-ciencias-2", band: "f3", level: "primaria", gradeLabel: "1°–2° de primaria", subject: "ciencias",
    title: "Mi cuerpo y los sentidos",
    videoId: "aLNWGLJsXvo", videoTitle: "Partes del cuerpo y los 5 sentidos", channel: "Smile and Learn - Español",
    objective: "Conocer las partes del cuerpo y los cinco sentidos.",
    paragraphs: [
      "Nuestro cuerpo tiene cabeza, tronco, brazos y piernas. Cada parte tiene un trabajo: las piernas caminan, los brazos agarran cosas y la cabeza piensa.",
      "Tenemos cinco sentidos: la vista (ojos), el oído (oídos), el olfato (nariz), el gusto (lengua) y el tacto (piel). Con ellos conocemos el mundo.",
    ],
    example: "Con la vista ves los colores, con el oído escuchas música y con el gusto sabes si algo es dulce o salado.",
    questions: [
      { q: "¿Con qué sentido escuchamos?", options: ["Con los ojos", "Con los oídos", "Con la nariz"], answer: 1 },
      { q: "¿Cuántos sentidos tenemos?", options: ["3", "4", "5"], answer: 2 },
      { q: "¿Con qué sentido saboreamos la comida?", options: ["Con la lengua", "Con las manos", "Con los ojos"], answer: 0 },
    ],
  },
  {
    id: "f3-historia-1", band: "f3", level: "primaria", gradeLabel: "1°–2° de primaria", subject: "historia",
    title: "Mi familia y mi comunidad",
    videoId: "Gvvor0nILjI", videoTitle: "Las familias mexicanas, características y diversidad", channel: "TV UNAM",
    objective: "Reconocer a la familia y a la comunidad donde vivimos.",
    paragraphs: [
      "La familia es el grupo de personas que viven contigo y te cuidan: mamá, papá, abuelos, hermanos. Cada familia es distinta y todas valen lo mismo.",
      "La comunidad es el lugar donde vives con tus vecinos: tu colonia o tu pueblo, con su escuela, su mercado y sus costumbres. En la comunidad nos ayudamos entre todos.",
    ],
    example: "Tu familia te ayuda con la tarea y tus vecinos de la comunidad te saludan en la calle: los dos grupos son importantes para ti.",
    questions: [
      { q: "¿Quiénes forman tu familia?", options: ["Solo tus amigos", "Las personas que viven contigo y te cuidan", "Solo tus maestros"], answer: 1 },
      { q: "¿Qué es tu comunidad?", options: ["El lugar donde vives con tus vecinos", "Tu salón de clases", "Tu casa nada más"], answer: 0 },
      { q: "¿Todas las familias son iguales?", options: ["Sí, todas iguales", "No, cada familia es distinta", "Solo hay un tipo"], answer: 1 },
    ],
  },
  {
    id: "f3-historia-2", band: "f3", level: "primaria", gradeLabel: "1°–2° de primaria", subject: "historia",
    title: "Los símbolos de México",
    videoId: "fU9kNZCgH0Q", videoTitle: "Día de la Bandera", channel: "Secretaría de Marina Armada de México",
    objective: "Conocer los tres símbolos de México: bandera, escudo e himno.",
    paragraphs: [
      "México tiene tres símbolos: la Bandera, el Escudo y el Himno Nacional. Son lo que nos identifica como mexicanos en todo el mundo.",
      "La Bandera tiene tres colores: verde, blanco y rojo, y en el centro el águila sobre el nopal devorando una serpiente. El Himno es la canción que cantamos en las ceremonias.",
    ],
    example: "El 24 de febrero se celebra el Día de la Bandera. Ese día en las escuelas se honra a la bandera con una ceremonia.",
    questions: [
      { q: "¿Cuáles son los colores de la Bandera de México?", options: ["Azul, blanco y rojo", "Verde, blanco y rojo", "Verde, amarillo y rojo"], answer: 1 },
      { q: "¿Qué hay en el centro de la bandera?", options: ["Un sol", "Un águila sobre un nopal", "Una estrella"], answer: 1 },
      { q: "¿Cuándo es el Día de la Bandera?", options: ["16 de septiembre", "24 de febrero", "20 de noviembre"], answer: 1 },
    ],
  },
  {
    id: "f3-ingles-1", band: "f3", level: "primaria", gradeLabel: "1°–2° de primaria", subject: "ingles",
    title: "Colors and numbers",
    videoId: "b6MAFjslcQs", videoTitle: "Canciones bilingües: colores y números en inglés y español", channel: "BabyBeatSongs",
    objective: "Aprender los colores y los números del 1 al 10 en inglés.",
    paragraphs: [
      "En inglés, los colores son: red (rojo), blue (azul), green (verde), yellow (amarillo), black (negro) y white (blanco). Se dicen antes de la cosa: «red apple» es manzana roja.",
      "Los números del 1 al 10 son: one, two, three, four, five, six, seven, eight, nine, ten. Se practican contando cosas: one apple, two apples.",
    ],
    example: "«I see three red cars» significa «Veo tres carros rojos»: three es 3 y red es rojo.",
    questions: [
      { q: "¿Cómo se dice «rojo» en inglés?", options: ["Blue", "Red", "Green"], answer: 1 },
      { q: "¿Cómo se dice el número 5 en inglés?", options: ["Three", "Four", "Five"], answer: 2 },
      { q: "¿Cómo se dice «azul» en inglés?", options: ["Blue", "Yellow", "Black"], answer: 0 },
    ],
  },
  {
    id: "f3-ingles-2", band: "f3", level: "primaria", gradeLabel: "1°–2° de primaria", subject: "ingles",
    title: "Animals and family",
    videoId: "sx3jP4F0kRo", videoTitle: "Los animales en inglés", channel: "Sebibu Kids",
    objective: "Aprender los animales y la familia en inglés.",
    paragraphs: [
      "Los animales en inglés: dog (perro), cat (gato), bird (pájaro), fish (pez), frog (rana), cow (vaca) y mouse (ratón).",
      "La familia en inglés: mother (mamá), father (papá), brother (hermano), sister (hermana), grandmother (abuela) y grandfather (abuelo).",
    ],
    example: "«My mother has a cat» significa «Mi mamá tiene un gato»: mother es mamá y cat es gato.",
    questions: [
      { q: "¿Cómo se dice «perro» en inglés?", options: ["Cat", "Dog", "Bird"], answer: 1 },
      { q: "¿Cómo se dice «mamá» en inglés?", options: ["Father", "Mother", "Sister"], answer: 1 },
      { q: "¿Cómo se dice «gato» en inglés?", options: ["Dog", "Fish", "Cat"], answer: 2 },
    ],
  },
];

// ---------- 3°–4° primaria (f4) ----------
LESSONS.push(
  {
    id: "f4-matematicas-1", band: "f4", level: "primaria", gradeLabel: "3°–4° de primaria", subject: "matematicas",
    title: "Multiplicar es sumar muchas veces",
    videoId: "YFtEaVw5k1A", videoTitle: "Aprendiendo a multiplicar. La multiplicación", channel: "Happy Learning Español",
    objective: "Entender la multiplicación como una suma repetida.",
    paragraphs: [
      "Multiplicar es sumar muchas veces el mismo número. 4 × 3 significa 4 + 4 + 4, que es 12. Por eso 4 grupos de 3 cosas son 12 cosas.",
      "Las tablas de multiplicar te ahorran tiempo: si sabes que 7 × 8 = 56, no tienes que sumar 8 siete veces. Se aprenden de poco en poco, una tabla a la vez.",
    ],
    example: "Si cada caja tiene 6 huevos y tienes 5 cajas, tienes 5 × 6 = 30 huevos.",
    questions: [
      { q: "¿Cuánto es 4 × 3?", options: ["7", "12", "16"], answer: 1 },
      { q: "¿Qué es lo mismo que 5 × 2?", options: ["5 + 2", "5 + 5", "5 − 2"], answer: 1 },
      { q: "¿Cuánto es 7 × 8?", options: ["54", "56", "64"], answer: 1 },
    ],
  },
  {
    id: "f4-matematicas-2", band: "f4", level: "primaria", gradeLabel: "3°–4° de primaria", subject: "matematicas",
    title: "Fracciones: mitades y cuartos",
    videoId: "6yHOKtIcrMM", videoTitle: "Fracciones: medios y cuartos", channel: "ElShowDelNerd",
    objective: "Entender las fracciones 1/2 y 1/4 con ejemplos de la vida diaria.",
    paragraphs: [
      "Una fracción es una parte de un entero partido en partes iguales. 1/2 es la mitad: una pizza partida en 2 pedazos iguales, un pedazo es 1/2.",
      "1/4 es un cuarto: la pizza partida en 4 pedazos iguales. Dos cuartos (2/4) son lo mismo que una mitad (1/2).",
    ],
    example: "Si partes una naranja en 4 gajos iguales y te comes 1, te comiste 1/4 de la naranja.",
    questions: [
      { q: "¿Cuánto es la mitad de 8?", options: ["2", "4", "6"], answer: 1 },
      { q: "¿Qué fracción es un cuarto?", options: ["1/2", "1/3", "1/4"], answer: 2 },
      { q: "¿Cuánto es 2/4?", options: ["Un cuarto", "Una mitad", "Un entero"], answer: 1 },
    ],
  },
  {
    id: "f4-matematicas-3", band: "f4", level: "primaria", gradeLabel: "3°–4° de primaria", subject: "matematicas",
    title: "Medir: metros, litros y kilos",
    videoId: "h5xCiZrmsEY", videoTitle: "Medidas de longitud y unidades de medida", channel: "AulaFacil",
    objective: "Medir longitudes en metros, capacidad en litros y peso en kilos.",
    paragraphs: [
      "Para medir lo largo usamos el metro: 1 metro son 100 centímetros. Una puerta mide unos 2 metros de alto. Para medir líquidos usamos el litro: una botella grande de agua tiene 1 litro.",
      "Para medir lo pesado usamos el kilo: 1 kilo son 1000 gramos. Una bolsa de azúcar de 1 kilo pesa lo mismo que 1000 gramos.",
    ],
    example: "Si una cuerda mide 3 metros y la cortas en 3 partes iguales, cada parte mide 1 metro.",
    questions: [
      { q: "¿Cuántos centímetros tiene 1 metro?", options: ["10", "100", "1000"], answer: 1 },
      { q: "¿Con qué se mide un líquido?", options: ["Con kilos", "Con litros", "Con metros"], answer: 1 },
      { q: "¿Cuántos gramos tiene 1 kilo?", options: ["100", "500", "1000"], answer: 2 },
    ],
  },
  {
    id: "f4-espanol-1", band: "f4", level: "primaria", gradeLabel: "3°–4° de primaria", subject: "espanol",
    title: "Verbos en acción",
    videoId: "xCK3JVp1yRQ", videoTitle: "Los verbos", channel: "Happy Learning Español",
    objective: "Identificar los verbos y conjugarlos en presente, pasado y futuro.",
    paragraphs: [
      "El verbo dice la acción: correr, comer, estudiar, jugar. Sin verbo, la oración no tiene acción: «El perro» no dice nada, pero «El perro corre» sí.",
      "El verbo cambia según el tiempo: hoy corro (presente), ayer corrí (pasado) y mañana correré (futuro). También cambia según quién lo hace: yo corro, tú corres, él corre.",
    ],
    example: "«María estudia todos los días»: el verbo es «estudia», está en presente y lo hace María.",
    questions: [
      { q: "¿Cuál es el verbo en «El niño juega»?", options: ["El", "Niño", "Juega"], answer: 2 },
      { q: "¿En qué tiempo está «ayer comí»?", options: ["Presente", "Pasado", "Futuro"], answer: 1 },
      { q: "¿Cómo terminan los verbos?", options: ["En -ar, -er o -ir", "En -o, -a", "En -mente"], answer: 0 },
    ],
  },
  {
    id: "f4-espanol-2", band: "f4", level: "primaria", gradeLabel: "3°–4° de primaria", subject: "espanol",
    title: "Comprender lo que lees",
    videoId: "6d7ASGqdIqA", videoTitle: "Caperucita Roja: tiempo de leer", channel: "LECTOESCRITURA",
    objective: "Leer un cuento y entender quiénes son los personajes y qué pasa.",
    paragraphs: [
      "Comprender lo que lees es entender la historia, no solo leer las palabras. Pregúntate: ¿quiénes son los personajes? ¿Dónde pasa? ¿Qué problema hay y cómo se resuelve?",
      "En «Caperucita Roja», la niña lleva comida a su abuela, se encuentra al lobo en el bosque y el cazador la rescata. Si puedes contar el cuento con tus palabras, lo comprendiste.",
    ],
    example: "Después de leer, resume en 3 frases: principio (Caperucita sale de su casa), problema (el lobo engaña a la abuela) y final (el cazador los rescata).",
    questions: [
      { q: "¿Qué es comprender lo que lees?", options: ["Leer muy rápido", "Entender la historia", "Memorizar las palabras"], answer: 1 },
      { q: "¿Quién es el personaje principal de Caperucita Roja?", options: ["El lobo", "Caperucita", "El cazador"], answer: 1 },
      { q: "¿Cómo sabes que comprendiste un cuento?", options: ["Si lo cuentas con tus palabras", "Si lo lees en voz alta", "Si es corto"], answer: 0 },
    ],
  },
  {
    id: "f4-espanol-3", band: "f4", level: "primaria", gradeLabel: "3°–4° de primaria", subject: "espanol",
    title: "Palabras agudas, graves y esdrújulas",
    videoId: "RNvlvTitFm0", videoTitle: "Palabras agudas, llanas y esdrújulas", channel: "AulaFacil",
    objective: "Clasificar las palabras según dónde llevan el golpe de voz y cuándo llevan tilde.",
    paragraphs: [
      "Las palabras agudas llevan el golpe de voz en la última sílaba: ca-mión, pa-red. Llevan tilde si terminan en n, s o vocal: camión sí, pared no.",
      "Las graves llevan el golpe en la penúltima sílaba: ár-bol, me-sa. Las esdrújulas lo llevan en la antepenúltima y siempre llevan tilde: pá-ja-ro, mú-si-ca.",
    ],
    example: "«Camión» es aguda (golpe en -mión, termina en n, lleva tilde). «Árbol» es grave (golpe en ár-, termina en l, lleva tilde porque no termina en n, s o vocal).",
    questions: [
      { q: "¿Dónde llevan el golpe las palabras agudas?", options: ["En la primera sílaba", "En la última sílaba", "En la del medio"], answer: 1 },
      { q: "¿Qué palabra es esdrújula?", options: ["Camión", "Mesa", "Pájaro"], answer: 2 },
      { q: "¿Cuándo lleva tilde una palabra aguda?", options: ["Siempre", "Si termina en n, s o vocal", "Nunca"], answer: 1 },
    ],
  },
  {
    id: "f4-ciencias-1", band: "f4", level: "primaria", gradeLabel: "3°–4° de primaria", subject: "ciencias",
    title: "El ciclo del agua",
    videoId: "QDCohXW6blg", videoTitle: "El ciclo del agua", channel: "Happy Learning Español",
    objective: "Explicar el ciclo del agua: evaporación, condensación y precipitación.",
    paragraphs: [
      "El agua nunca se acaba: siempre está dando vueltas. El sol calienta el agua de los mares y ríos y se evapora, sube como vapor invisible.",
      "Arriba, el vapor se enfría y se condensa formando las nubes. Cuando las gotas pesan mucho, caen como lluvia y el agua vuelve a los ríos y al mar. El ciclo empieza otra vez.",
    ],
    example: "Cuando hierve agua en una olla y ves vapor, es evaporación. Cuando ese vapor toca una tapa fría y se hacen gotitas, es condensación.",
    questions: [
      { q: "¿Qué hace el sol con el agua?", options: ["La congela", "La evapora", "La esconde"], answer: 1 },
      { q: "¿Cómo se forman las nubes?", options: ["Por condensación del vapor", "Por la lluvia", "Por el viento"], answer: 0 },
      { q: "¿Qué es la precipitación?", options: ["El agua que sube", "El agua que cae como lluvia", "El agua del mar"], answer: 1 },
    ],
  },
  {
    id: "f4-ciencias-2", band: "f4", level: "primaria", gradeLabel: "3°–4° de primaria", subject: "ciencias",
    title: "Ecosistemas y cadenas alimentarias",
    videoId: "LtDpx5HCG_Y", videoTitle: "¿Qué es la cadena alimenticia?", channel: "FlexFlix Kids en Español (Aula365)",
    objective: "Entender qué es un ecosistema y cómo se alimentan unos seres de otros.",
    paragraphs: [
      "Un ecosistema es un lugar con seres vivos y su ambiente: el bosque, el desierto o el mar. Ahí todo está conectado: si falta una especie, las demás lo sienten.",
      "En la cadena alimentaria, las plantas producen su comida con el sol, los herbívoros comen plantas y los carnívoros comen herbívoros. Si se rompe un eslabón, la cadena se desequilibra.",
    ],
    example: "Pasto → conejo → zorro: el conejo come pasto y el zorro come conejo. Si se acaban los conejos, el zorro no tiene qué comer.",
    questions: [
      { q: "¿Qué es un ecosistema?", options: ["Un animal", "Un lugar con seres vivos y su ambiente", "Una planta"], answer: 1 },
      { q: "¿Quién produce comida en la cadena alimentaria?", options: ["Los carnívoros", "Las plantas", "Los herbívoros"], answer: 1 },
      { q: "¿Qué pasa si se rompe un eslabón de la cadena?", options: ["Nada", "Se desequilibra todo", "Crece más comida"], answer: 1 },
    ],
  },
  {
    id: "f4-historia-1", band: "f4", level: "primaria", gradeLabel: "3°–4° de primaria", subject: "historia",
    title: "México prehispánico: mayas y mexicas",
    videoId: "Q8EqaYUfrSY", videoTitle: "El México prehispánico: historia completa", channel: "Curiosity Chronicles",
    objective: "Conocer a los mayas y a los mexicas, dos grandes culturas de México.",
    paragraphs: [
      "Mucho antes de la llegada de los españoles, en México vivían grandes culturas. Los mayas vivían en el sureste, construyeron pirámides como Chichén Itzá y crearon un calendario muy preciso.",
      "Los mexicas vivían en el centro y su capital era Tenochtitlan, una ciudad sobre un lago donde hoy está la Ciudad de México. Eran grandes guerreros y agricultores.",
    ],
    example: "El calendario maya tenía 365 días, como el nuestro. Los mexicas fundaron Tenochtitlan en 1325, donde vieron al águila sobre el nopal.",
    questions: [
      { q: "¿Dónde vivían los mayas?", options: ["En el norte", "En el sureste", "En el centro"], answer: 1 },
      { q: "¿Cuál era la capital de los mexicas?", options: ["Chichén Itzá", "Tenochtitlan", "Palenque"], answer: 1 },
      { q: "¿Qué construyeron los mayas?", options: ["Pirámides", "Castillos", "Rascacielos"], answer: 0 },
    ],
  },
  {
    id: "f4-historia-2", band: "f4", level: "primaria", gradeLabel: "3°–4° de primaria", subject: "historia",
    title: "La Independencia de México",
    videoId: "fUzyUVbUd1E", videoTitle: "La independencia de México, explicación para niños", channel: "Itzy cuentos",
    objective: "Conocer cómo y cuándo empezó la Independencia de México.",
    paragraphs: [
      "Durante casi 300 años, México fue colonia de España y los españoles mandaban. El 16 de septiembre de 1810, el cura Miguel Hidalgo dio el Grito de Dolores y el pueblo se levantó para ser libre.",
      "La lucha duró 11 años. En 1821 México logró su independencia y se volvió un país libre. Por eso el 16 de septiembre es nuestra fiesta más importante.",
    ],
    example: "Cada 15 de septiembre por la noche, el presidente da el Grito desde el balcón y el pueblo grita «¡Viva México!» tres veces.",
    questions: [
      { q: "¿Cuándo empezó la Independencia?", options: ["16 de septiembre de 1810", "20 de noviembre de 1910", "5 de mayo de 1862"], answer: 0 },
      { q: "¿Quién dio el Grito de Dolores?", options: ["Benito Juárez", "Miguel Hidalgo", "José María Morelos"], answer: 1 },
      { q: "¿En qué año terminó la Independencia?", options: ["1810", "1821", "1910"], answer: 1 },
    ],
  },
  {
    id: "f4-ingles-1", band: "f4", level: "primaria", gradeLabel: "3°–4° de primaria", subject: "ingles",
    title: "My day: rutinas en inglés",
    videoId: "zaBGVCYjQLA", videoTitle: "Rutinas diarias en inglés: presente simple", channel: "Servicios Educativos YES EMS",
    objective: "Describir la rutina diaria en inglés con el presente simple.",
    paragraphs: [
      "Para hablar de tu día en inglés se usa el presente simple: «I wake up at 7» (me levanto a las 7), «I eat breakfast» (desayuno), «I go to school» (voy a la escuela).",
      "Los adverbios de frecuencia dicen cada cuándo haces algo: always (siempre), usually (usualmente), sometimes (a veces), never (nunca). Van antes del verbo: «I always brush my teeth».",
    ],
    example: "«I usually have lunch at 2» significa «Usualmente almuerzo a las 2».",
    questions: [
      { q: "¿Cómo se dice «me levanto a las 7»?", options: ["I wake up at 7", "I sleep at 7", "I eat at 7"], answer: 0 },
      { q: "¿Qué significa «always»?", options: ["Nunca", "A veces", "Siempre"], answer: 2 },
      { q: "¿Cómo se dice «voy a la escuela»?", options: ["I go to school", "I go to bed", "I go home"], answer: 0 },
    ],
  },
  {
    id: "f4-ingles-2", band: "f4", level: "primaria", gradeLabel: "3°–4° de primaria", subject: "ingles",
    title: "Food and likes",
    videoId: "BMrJBjmhOxE", videoTitle: "Las comidas que nos gustan en inglés", channel: "Inglés en Familia",
    objective: "Nombrar comidas en inglés y decir lo que te gusta con like.",
    paragraphs: [
      "Las comidas en inglés: pizza (pizza), rice (arroz), chicken (pollo), apple (manzana), milk (leche), bread (pan).",
      "Para decir lo que te gusta se usa «like»: «I like pizza» (me gusta la pizza). Para lo que no te gusta: «I don't like fish» (no me gusta el pescado).",
    ],
    example: "«I like apples and milk» significa «Me gustan las manzanas y la leche».",
    questions: [
      { q: "¿Cómo se dice «me gusta la pizza»?", options: ["I like pizza", "I don't like pizza", "I eat pizza"], answer: 0 },
      { q: "¿Cómo se dice «pollo» en inglés?", options: ["Rice", "Chicken", "Bread"], answer: 1 },
      { q: "¿Cómo se dice «no me gusta el pescado»?", options: ["I like fish", "I don't like fish", "I like milk"], answer: 1 },
    ],
  },
);

// ---------- 5°–6° primaria (f5) ----------
LESSONS.push(
  {
    id: "f5-matematicas-1", band: "f5", level: "primaria", gradeLabel: "5°–6° de primaria", subject: "matematicas",
    title: "Fracciones y decimales",
    videoId: "Af0ZhDo-f5A", videoTitle: "Ordenando expresiones numéricas: fracciones y decimales", channel: "Khan Academy en Español",
    objective: "Convertir fracciones a decimales y ordenarlos.",
    paragraphs: [
      "Una fracción también se puede escribir como decimal: 1/2 = 0.5, 1/4 = 0.25, 3/4 = 0.75. Para convertir, divide el número de arriba entre el de abajo.",
      "Para ordenar fracciones y decimales, conviértelos todos a decimales y compáralos: 0.5 es mayor que 0.25, así que 1/2 es mayor que 1/4.",
    ],
    example: "3/10 = 0.3: divide 3 entre 10 y sale 0.3. Y 0.3 es menor que 1/2 (0.5).",
    questions: [
      { q: "¿Cuánto es 1/2 en decimal?", options: ["0.2", "0.5", "0.75"], answer: 1 },
      { q: "¿Cuánto es 1/4 en decimal?", options: ["0.25", "0.4", "0.5"], answer: 0 },
      { q: "¿Cuál es mayor: 0.75 o 0.5?", options: ["0.5", "0.75", "Son iguales"], answer: 1 },
    ],
  },
  {
    id: "f5-matematicas-2", band: "f5", level: "primaria", gradeLabel: "5°–6° de primaria", subject: "matematicas",
    title: "Porcentajes en la vida diaria",
    videoId: "ETvdnLWIFhU", videoTitle: "Porcentajes súper fácil, para principiantes", channel: "Daniel Carreón",
    objective: "Calcular porcentajes en precios, descuentos y estadísticas.",
    paragraphs: [
      "Un porcentaje es una parte de 100. El 50% es la mitad, el 25% es un cuarto y el 10% es la décima parte. Los porcentajes están en todos lados: descuentos, impuestos, baterías del celular.",
      "Para sacar un porcentaje, multiplica el número por el porcentaje y divide entre 100. El 20% de 150 es (20 × 150) ÷ 100 = 30.",
    ],
    example: "Un pantalón de $400 con 25% de descuento: el descuento es $100, así que pagas $300.",
    questions: [
      { q: "¿Cuánto es el 50% de 80?", options: ["20", "40", "60"], answer: 1 },
      { q: "¿Cuánto es el 10% de 200?", options: ["10", "20", "50"], answer: 1 },
      { q: "¿Qué es el 25%?", options: ["La mitad", "Un cuarto", "La décima parte"], answer: 1 },
    ],
  },
  {
    id: "f5-matematicas-3", band: "f5", level: "primaria", gradeLabel: "5°–6° de primaria", subject: "matematicas",
    title: "Área y perímetro",
    videoId: "sbxZkB2XDxA", videoTitle: "Áreas y perímetros de figuras", channel: "FIESTIKIDS",
    objective: "Calcular el área y el perímetro de rectángulos y cuadrados.",
    paragraphs: [
      "El perímetro es la suma de todos los lados de una figura: es su contorno. El área es lo que cabe dentro de la figura, su superficie.",
      "Para un rectángulo: perímetro = 2 × (largo + ancho) y área = largo × ancho. Para un cuadrado de lado 5: perímetro = 20 y área = 25.",
    ],
    example: "Un terreno de 10 m por 4 m tiene perímetro 28 m y área 40 m². El área se mide en metros cuadrados.",
    questions: [
      { q: "¿Cuál es el área de un rectángulo de 5 × 3?", options: ["8", "15", "16"], answer: 1 },
      { q: "¿Cuál es el perímetro de un cuadrado de lado 4?", options: ["8", "12", "16"], answer: 2 },
      { q: "¿Qué mide el perímetro?", options: ["La superficie", "El contorno", "El volumen"], answer: 1 },
    ],
  },
  {
    id: "f5-espanol-1", band: "f5", level: "primaria", gradeLabel: "5°–6° de primaria", subject: "espanol",
    title: "Tipos de texto: cuento, noticia y poema",
    videoId: "a9h05hbxRxo", videoTitle: "Tipos de textos", channel: "Profesor Benavides",
    objective: "Distinguir un cuento, una noticia y un poema por su propósito.",
    paragraphs: [
      "Cada texto tiene un propósito. El cuento entretiene contando una historia inventada. La noticia informa lo que pasó de verdad, con quién, cuándo y dónde.",
      "El poema expresa sentimientos con palabras bonitas y ritmo. Tiene versos y a veces rima. El cuento tiene personajes, la noticia tiene datos y el poema tiene emociones.",
    ],
    example: "«Érase una vez un dragón…» es un cuento. «Ayer llovió en Cancún» es una noticia. «La luna brilla en el cielo…» es un poema.",
    questions: [
      { q: "¿Qué texto informa lo que pasó de verdad?", options: ["El cuento", "La noticia", "El poema"], answer: 1 },
      { q: "¿Qué texto cuenta una historia inventada?", options: ["La noticia", "El poema", "El cuento"], answer: 2 },
      { q: "¿Qué tiene un poema?", options: ["Datos y fechas", "Versos y ritmo", "Personajes malos"], answer: 1 },
    ],
  },
  {
    id: "f5-espanol-2", band: "f5", level: "primaria", gradeLabel: "5°–6° de primaria", subject: "espanol",
    title: "Conectores: unir ideas al escribir",
    videoId: "N4RkNV3mN70", videoTitle: "La oración simple y compuesta", channel: "Profe Chévere",
    objective: "Usar conectores para unir ideas y que el texto se entienda mejor.",
    paragraphs: [
      "Los conectores son palabras que unen ideas: «y», «pero», «porque», «además», «entonces», «sin embargo». Sin ellos, el texto suena cortado y confuso.",
      "«Porque» da una razón: «Estudio porque quiero aprender». «Pero» marca un contraste: «Quería salir, pero llovió». «Entonces» marca una consecuencia: «Estudió mucho, entonces sacó 10».",
    ],
    example: "«Me gusta leer y escribir, pero no me gusta madrugar» usa «y» para sumar y «pero» para contrastar.",
    questions: [
      { q: "¿Qué conector da una razón?", options: ["Pero", "Porque", "Entonces"], answer: 1 },
      { q: "¿Qué conector marca un contraste?", options: ["Y", "Porque", "Pero"], answer: 2 },
      { q: "¿Para qué sirven los conectores?", options: ["Para unir ideas", "Para acortar palabras", "Para poner tildes"], answer: 0 },
    ],
  },
  {
    id: "f5-espanol-3", band: "f5", level: "primaria", gradeLabel: "5°–6° de primaria", subject: "espanol",
    title: "Sujeto y predicado",
    videoId: "W9vn4PU7e9Y", videoTitle: "La oración, el sujeto y el predicado", channel: "Happy Learning Español",
    objective: "Separar el sujeto y el predicado en una oración.",
    paragraphs: [
      "Toda oración tiene dos partes: el sujeto (de quién se habla) y el predicado (lo que se dice del sujeto). En «El perro ladra», el sujeto es «El perro» y el predicado es «ladra».",
      "Para encontrar el sujeto, pregunta ¿quién? al verbo: ¿quién ladra? El perro. Todo lo demás es el predicado.",
    ],
    example: "En «María y Juan juegan en el parque», el sujeto es «María y Juan» y el predicado es «juegan en el parque».",
    questions: [
      { q: "¿Cuál es el sujeto en «El gato duerme»?", options: ["Duerme", "El gato", "El"], answer: 1 },
      { q: "¿Qué es el predicado?", options: ["De quién se habla", "Lo que se dice del sujeto", "El verbo nada más"], answer: 1 },
      { q: "¿Cómo encuentras el sujeto?", options: ["Preguntando ¿quién? al verbo", "Buscando el punto", "Contando palabras"], answer: 0 },
    ],
  },
  {
    id: "f5-ciencias-1", band: "f5", level: "primaria", gradeLabel: "5°–6° de primaria", subject: "ciencias",
    title: "El sistema solar",
    videoId: "ZykXgSqet6A", videoTitle: "El sistema solar", channel: "Happy Learning Español",
    objective: "Nombrar los 8 planetas y entender que giran alrededor del Sol.",
    paragraphs: [
      "El sistema solar tiene al Sol en el centro y 8 planetas girando a su alrededor: Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno.",
      "La Tierra es el tercer planeta y el único con vida que conocemos. Júpiter es el más grande y Saturno tiene anillos. La Luna no es un planeta: es el satélite de la Tierra.",
    ],
    example: "Si cuentas desde el Sol: 1 Mercurio, 2 Venus, 3 Tierra (nosotros), 4 Marte, 5 Júpiter, 6 Saturno, 7 Urano, 8 Neptuno.",
    questions: [
      { q: "¿Cuántos planetas tiene el sistema solar?", options: ["7", "8", "9"], answer: 1 },
      { q: "¿Qué planeta es el tercero desde el Sol?", options: ["Marte", "Venus", "La Tierra"], answer: 2 },
      { q: "¿Qué planeta tiene anillos?", options: ["Júpiter", "Saturno", "Marte"], answer: 1 },
    ],
  },
  {
    id: "f5-ciencias-2", band: "f5", level: "primaria", gradeLabel: "5°–6° de primaria", subject: "ciencias",
    title: "Materia y sus cambios",
    videoId: "huVPSc9X61E", videoTitle: "Los estados de la materia y sus cambios", channel: "Happy Learning Español",
    objective: "Explicar los estados de la materia y cómo cambian con calor o frío.",
    paragraphs: [
      "La materia es todo lo que ocupa un lugar. Tiene 3 estados: sólido (hielo, con forma fija), líquido (agua, toma la forma del recipiente) y gas (vapor, se expande).",
      "Con calor, el hielo se derrite (fusión) y el agua se evapora (evaporación). Con frío, el vapor se condensa y el agua se congela (solidificación).",
    ],
    example: "El hielo es agua sólida. Al calentarlo se hace agua líquida y si sigue el calor se hace vapor (gas).",
    questions: [
      { q: "¿Cómo se llama el cambio de sólido a líquido?", options: ["Evaporación", "Fusión", "Condensación"], answer: 1 },
      { q: "¿Qué estado tiene forma fija?", options: ["Líquido", "Gas", "Sólido"], answer: 2 },
      { q: "¿Qué pasa al enfriar vapor de agua?", options: ["Se evapora", "Se condensa", "Se derrite"], answer: 1 },
    ],
  },
  {
    id: "f5-historia-1", band: "f5", level: "primaria", gradeLabel: "5°–6° de primaria", subject: "historia",
    title: "La Revolución Mexicana",
    videoId: "LNVz68AhMIY", videoTitle: "La Revolución Mexicana", channel: "Miss-Cuentos",
    objective: "Conocer las causas y los resultados de la Revolución Mexicana.",
    paragraphs: [
      "La Revolución Mexicana empezó el 20 de noviembre de 1910. El pueblo se levantó contra Porfirio Díaz, que llevaba más de 30 años en el poder y no dejaba votar libremente.",
      "De la Revolución salieron la Constitución de 1917, que dio derechos a los trabajadores y a los campesinos, y el reparto de tierras. Sus héroes más conocidos son Francisco I. Madero, Emiliano Zapata y Pancho Villa.",
    ],
    example: "Zapata luchaba por la tierra de los campesinos con su lema «Tierra y Libertad». Por eso su nombre está en muchas calles y escuelas.",
    questions: [
      { q: "¿Cuándo empezó la Revolución Mexicana?", options: ["16 de septiembre de 1810", "20 de noviembre de 1910", "5 de mayo de 1862"], answer: 1 },
      { q: "¿Contra quién se levantó el pueblo?", options: ["Contra España", "Contra Porfirio Díaz", "Contra Estados Unidos"], answer: 1 },
      { q: "¿Qué salió de la Revolución?", options: ["La Constitución de 1917", "La Independencia", "El Tratado de Libre Comercio"], answer: 0 },
    ],
  },
  {
    id: "f5-historia-2", band: "f5", level: "primaria", gradeLabel: "5°–6° de primaria", subject: "historia",
    title: "Geografía de México",
    videoId: "F-jIRJ2FYYI", videoTitle: "En busca de México: geografía", channel: "Los Textos De la Escuela",
    objective: "Ubicar a México en el mapa y conocer sus regiones.",
    paragraphs: [
      "México está en América del Norte, entre Estados Unidos al norte y Guatemala y Belice al sur. Tiene dos mares: el Pacífico al oeste y el Golfo de México y el Caribe al este.",
      "El país tiene 32 estados. El centro tiene montañas y volcanes como el Popocatépetl. El norte es más seco y el sureste tiene selvas y playas, como Cancún.",
    ],
    example: "Cancún está en Quintana Roo, en el sureste, junto al mar Caribe. La Ciudad de México está en el centro del país.",
    questions: [
      { q: "¿Entre qué países está México?", options: ["EE. UU. y Canadá", "EE. UU., Guatemala y Belice", "Brasil y Argentina"], answer: 1 },
      { q: "¿Cuántos estados tiene México?", options: ["28", "30", "32"], answer: 2 },
      { q: "¿Dónde está Cancún?", options: ["En el norte", "En Quintana Roo, junto al Caribe", "En el centro"], answer: 1 },
    ],
  },
  {
    id: "f5-ingles-1", band: "f5", level: "primaria", gradeLabel: "5°–6° de primaria", subject: "ingles",
    title: "Past simple: yesterday",
    videoId: "VLj-Dbz-CWk", videoTitle: "Past simple vs past continuous", channel: "Clases de inglés en español",
    objective: "Usar el past simple para hablar de ayer y de acciones terminadas.",
    paragraphs: [
      "El past simple habla de acciones que ya terminaron: «I visited my grandmother yesterday» (visité a mi abuela ayer). Casi siempre lleva una palabra de tiempo: yesterday, last week, ago.",
      "Los verbos regulares forman el pasado con -ed: play → played, watch → watched. Los irregulares cambian: go → went, eat → ate, see → saw.",
    ],
    example: "«I played soccer last Sunday» significa «Jugué futbol el domingo pasado». «Played» es el pasado de «play».",
    questions: [
      { q: "¿Cómo se dice «visité a mi abuela ayer»?", options: ["I visit my grandmother yesterday", "I visited my grandmother yesterday", "I will visit my grandmother"], answer: 1 },
      { q: "¿Cuál es el pasado de «go»?", options: ["Goed", "Went", "Gone"], answer: 1 },
      { q: "¿Qué palabra marca el pasado?", options: ["Tomorrow", "Yesterday", "Today"], answer: 1 },
    ],
  },
  {
    id: "f5-ingles-2", band: "f5", level: "primaria", gradeLabel: "5°–6° de primaria", subject: "ingles",
    title: "Comparatives: bigger, faster",
    videoId: "_bigpexl1vI", videoTitle: "Comparativos y superlativos", channel: "Inglés con Richard",
    objective: "Comparar dos cosas en inglés con -er y more.",
    paragraphs: [
      "Los comparativos comparan dos cosas. Con adjetivos cortos se agrega -er: big → bigger (más grande), fast → faster (más rápido). Se usa «than»: «My house is bigger than yours».",
      "Con adjetivos largos se usa «more»: beautiful → more beautiful (más bonito). Y para decir «el más» se usa «the»: «the biggest» (el más grande).",
    ],
    example: "«A car is faster than a bicycle» significa «Un carro es más rápido que una bicicleta».",
    questions: [
      { q: "¿Cómo se dice «más grande»?", options: ["Bigger", "Big", "Biggest"], answer: 0 },
      { q: "¿Cómo se dice «más bonito»?", options: ["Beautifuler", "More beautiful", "Most beautiful"], answer: 1 },
      { q: "¿Qué palabra se usa para comparar?", options: ["And", "Than", "With"], answer: 1 },
    ],
  },
);

// ---------- Secundaria (f6) ----------
LESSONS.push(
  {
    id: "f6-matematicas-1", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "matematicas",
    title: "Números con signo y ecuaciones",
    videoId: "9rbriUzAyJo", videoTitle: "Ecuaciones de primer grado", channel: "El Profe Luis",
    objective: "Resolver ecuaciones de primer grado con números positivos y negativos.",
    paragraphs: [
      "Los números con signo pueden ser positivos (+) o negativos (−). En la recta numérica, los negativos van a la izquierda del cero y los positivos a la derecha.",
      "Una ecuación de primer grado tiene una incógnita, la x. Para despejarla, pasa los números al otro lado cambiando su signo: si suma, pasa restando; si multiplica, pasa dividiendo.",
    ],
    example: "2x + 3 = 11: pasa el 3 restando (2x = 8) y el 2 dividiendo (x = 4). Comprueba: 2×4 + 3 = 11.",
    questions: [
      { q: "¿Cuánto es x si x + 5 = 12?", options: ["5", "7", "17"], answer: 1 },
      { q: "¿Cuánto es (−3) + 8?", options: ["5", "−5", "11"], answer: 0 },
      { q: "¿Cuánto es 3x = 15?", options: ["x = 3", "x = 5", "x = 45"], answer: 1 },
    ],
  },
  {
    id: "f6-matematicas-2", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "matematicas",
    title: "Proporcionalidad y regla de tres",
    videoId: "uQO_oBKqypQ", videoTitle: "Regla de tres simple directa", channel: "Matemáticas profe Alex",
    objective: "Resolver problemas de proporcionalidad con la regla de tres.",
    paragraphs: [
      "Dos cantidades son proporcionales cuando crecen o bajan juntas: si compras el doble de kilos, pagas el doble. La regla de tres encuentra el valor que falta.",
      "Se acomodan los datos en forma de cruz: si 2 kilos cuestan $40, 5 kilos cuestan (5 × 40) ÷ 2 = $100. Multiplica cruzado y divide entre el que queda solo.",
    ],
    example: "Si 3 playeras cuestan $150, una cuesta $50 y 7 cuestan $350.",
    questions: [
      { q: "Si 2 kilos cuestan $40, ¿cuánto cuestan 5 kilos?", options: ["$80", "$100", "$120"], answer: 1 },
      { q: "Si 4 obreros tardan 6 días, ¿cuánto tardan 8 obreros?", options: ["3 días", "6 días", "12 días"], answer: 0 },
      { q: "¿Qué es la proporcionalidad directa?", options: ["Cuando al crecer una, la otra baja", "Cuando crecen juntas", "Cuando no cambian"], answer: 1 },
    ],
  },
  {
    id: "f6-matematicas-3", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "matematicas",
    title: "Teorema de Pitágoras",
    videoId: "eTEBvBIz8Ok", videoTitle: "Teorema de Pitágoras súper fácil", channel: "Daniel Carreón",
    objective: "Aplicar el teorema de Pitágoras para hallar el lado de un triángulo rectángulo.",
    paragraphs: [
      "En un triángulo rectángulo (uno con un ángulo de 90°), el lado más largo se llama hipotenusa y los otros dos son los catetos. El teorema dice: a² + b² = c².",
      "Si conoces los dos catetos, sacas la hipotenusa con raíz cuadrada. Si conoces la hipotenusa y un cateto, despejas el otro cateto.",
    ],
    example: "Catetos 3 y 4: 3² + 4² = 9 + 16 = 25, y la raíz de 25 es 5. La hipotenusa mide 5.",
    questions: [
      { q: "¿Cómo se llama el lado más largo del triángulo rectángulo?", options: ["Cateto", "Hipotenusa", "Base"], answer: 1 },
      { q: "Si los catetos son 6 y 8, ¿cuánto mide la hipotenusa?", options: ["10", "12", "14"], answer: 0 },
      { q: "¿Qué dice el teorema de Pitágoras?", options: ["a + b = c", "a² + b² = c²", "a × b = c"], answer: 1 },
    ],
  },
  {
    id: "f6-espanol-1", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "espanol",
    title: "Argumentar y debatir",
    videoId: "y6ZhdPeJUM8", videoTitle: "Técnicas para argumentar", channel: "acervo - aprende_mx",
    objective: "Construir argumentos con razones y ejemplos para defender una idea.",
    paragraphs: [
      "Argumentar es dar razones para defender una idea. Un buen argumento tiene una tesis (lo que opinas), razones (por qué lo opinas) y ejemplos que lo prueben.",
      "En un debate, escucha al otro, responde a sus razones sin insultar y cierra con tu conclusión. Gana quien tiene mejores razones, no quien grita más.",
    ],
    example: "Tesis: «La lectura mejora la memoria». Razón: al leer retienes personajes y datos. Ejemplo: quien lee a diario recuerda mejor lo que estudia.",
    questions: [
      { q: "¿Qué es un argumento?", options: ["Un insulto", "Una razón para defender una idea", "Una pregunta"], answer: 1 },
      { q: "¿Qué lleva un buen argumento?", options: ["Solo opiniones", "Tesis, razones y ejemplos", "Solo ejemplos"], answer: 1 },
      { q: "¿Qué se debe hacer en un debate?", options: ["Gritar más fuerte", "Escuchar y responder con razones", "Interrumpir siempre"], answer: 1 },
    ],
  },
  {
    id: "f6-espanol-2", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "espanol",
    title: "Literatura: cuento y novela",
    videoId: "um77p7KMkDI", videoTitle: "El género narrativo: cuento y novela", channel: "Miss Sherley",
    objective: "Distinguir el cuento de la novela y reconocer sus elementos.",
    paragraphs: [
      "El cuento y la novela son textos narrativos: cuentan una historia. El cuento es corto, con pocos personajes y un solo conflicto. La novela es larga, con muchos personajes, capítulos y varias historias.",
      "Toda narración tiene narrador (quien cuenta), personajes (quienes viven la historia), espacio (dónde pasa) y tiempo (cuándo pasa).",
    ],
    example: "«Caperucita Roja» es un cuento: una niña, un lobo y un final rápido. «Don Quijote» es una novela: cientos de páginas y muchos personajes.",
    questions: [
      { q: "¿Qué es más largo, el cuento o la novela?", options: ["El cuento", "La novela", "Son iguales"], answer: 1 },
      { q: "¿Quién cuenta la historia?", options: ["El personaje", "El narrador", "El autor"], answer: 1 },
      { q: "¿Qué tiene toda narración?", options: ["Solo diálogos", "Narrador, personajes, espacio y tiempo", "Solo un final"], answer: 1 },
    ],
  },
  {
    id: "f6-espanol-3", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "espanol",
    title: "Signos de puntuación",
    videoId: "RW9cRKSU27U", videoTitle: "Los signos de puntuación: definición, tipos y usos", channel: "Estudiando con Jackeline",
    objective: "Usar correctamente punto, coma, dos puntos y signos de interrogación y admiración.",
    paragraphs: [
      "Los signos de puntuación le dan orden y sentido al texto. El punto cierra ideas, la coma separa elementos de una lista o marca una pausa, y los dos puntos anuncian algo: una lista o una cita.",
      "Los signos de interrogación (¿?) se usan para preguntar y los de admiración (¡!) para exclamar. En español se abren y se cierran.",
    ],
    example: "«Compré pan, leche y huevos.» Las comas separan la lista. «¿Vienes mañana?» es una pregunta con sus dos signos.",
    questions: [
      { q: "¿Para qué sirve la coma?", options: ["Para cerrar el texto", "Para separar elementos o marcar pausas", "Para preguntar"], answer: 1 },
      { q: "¿Qué anuncian los dos puntos?", options: ["Una pregunta", "Una lista o una cita", "El final"], answer: 1 },
      { q: "¿Cómo se escriben los signos de interrogación en español?", options: ["Solo al final", "Al inicio y al final", "Solo al inicio"], answer: 1 },
    ],
  },
  {
    id: "f6-ciencias-1", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "ciencias",
    title: "Biología: la célula",
    videoId: "d3E7TI-MGkk", videoTitle: "Biología: ¡Vamos a comer células!", channel: "@prende_mx (SEP)",
    objective: "Identificar las partes de la célula y su función.",
    paragraphs: [
      "La célula es la unidad más pequeña con vida. Todos los seres vivos están hechos de una o muchas células. Hay células animales y vegetales.",
      "Sus partes principales son: la membrana (la piel que la envuelve), el citoplasma (el líquido de adentro) y el núcleo (el centro de control, donde está el ADN). La célula vegetal además tiene pared celular y cloroplastos para hacer fotosíntesis.",
    ],
    example: "Tu cuerpo tiene billones de células: las de la piel te protegen, las de los músculos te mueven y las de la sangre llevan oxígeno.",
    questions: [
      { q: "¿Qué es la célula?", options: ["Un órgano", "La unidad más pequeña con vida", "Un tejido"], answer: 1 },
      { q: "¿Qué parte controla la célula?", options: ["La membrana", "El núcleo", "El citoplasma"], answer: 1 },
      { q: "¿Qué tiene la célula vegetal que la animal no tiene?", options: ["Núcleo", "Cloroplastos", "Membrana"], answer: 1 },
    ],
  },
  {
    id: "f6-ciencias-2", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "ciencias",
    title: "Física: fuerza y movimiento",
    videoId: "hwgMK_3nBiQ", videoTitle: "Las fuerzas y el movimiento", channel: "acervo - aprende_mx",
    objective: "Explicar qué es una fuerza y cómo cambia el movimiento.",
    paragraphs: [
      "Una fuerza es un empujón o un jalón que cambia el movimiento de algo: lo pone en marcha, lo frena o cambia su dirección. Se mide en newtons.",
      "La gravedad es la fuerza que jala todo hacia la Tierra. La fricción es la fuerza que frena cuando dos cosas se rozan, como las llantas con el piso. Sin fricción, nada se detendría.",
    ],
    example: "Si empujas una caja con más fuerza, se mueve más rápido. Si el piso es liso (poca fricción), la caja se desliza más lejos.",
    questions: [
      { q: "¿Qué es una fuerza?", options: ["Un empujón o jalón", "Un tipo de energía", "Un movimiento"], answer: 0 },
      { q: "¿Qué fuerza jala todo hacia la Tierra?", options: ["La fricción", "La gravedad", "El magnetismo"], answer: 1 },
      { q: "¿Qué hace la fricción?", options: ["Acelera las cosas", "Frena el movimiento", "Levanta objetos"], answer: 1 },
    ],
  },
  {
    id: "f6-ciencias-3", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "ciencias",
    title: "Química: átomos y tabla periódica",
    videoId: "sBABD9Jefts", videoTitle: "Regularidades en la tabla periódica", channel: "Aprende Ciencias en Casa",
    objective: "Entender el átomo y cómo se ordenan los elementos en la tabla periódica.",
    paragraphs: [
      "El átomo es la parte más pequeña de la materia. Tiene protones (positivos) y neutrones en el núcleo, y electrones (negativos) girando alrededor.",
      "La tabla periódica ordena los 118 elementos por su número atómico. Los de la misma columna se parecen: por ejemplo, el oxígeno y el azufre reaccionan de forma parecida.",
    ],
    example: "El agua es H₂O: 2 átomos de hidrógeno y 1 de oxígeno. El oxígeno tiene número atómico 8: tiene 8 protones.",
    questions: [
      { q: "¿Qué tiene el núcleo del átomo?", options: ["Electrones", "Protones y neutrones", "Solo neutrones"], answer: 1 },
      { q: "¿Cómo se ordenan los elementos en la tabla periódica?", options: ["Por su tamaño", "Por su número atómico", "Por su color"], answer: 1 },
      { q: "¿Cuántos átomos de hidrógeno tiene el agua (H₂O)?", options: ["1", "2", "3"], answer: 1 },
    ],
  },
  {
    id: "f6-historia-1", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "historia",
    title: "México en el siglo XX",
    videoId: "TsnwNXVy4VA", videoTitle: "El último tramo, 1929-2000: México en el siglo XX", channel: "El Colegio de México",
    objective: "Recorrer los hechos principales de México entre 1929 y 2000.",
    paragraphs: [
      "Después de la Revolución, México se fue estabilizando: se creó el partido que gobernó casi todo el siglo (el PRI), se repartieron tierras y se construyeron escuelas y carreteras.",
      "En la segunda mitad del siglo pasaron cosas grandes: el terremoto de 1985, la llegada de la televisión a todos los hogares, la crisis de 1994 y, al final, elecciones más libres que abrieron la democracia.",
    ],
    example: "En 1968 México fue sede de los Juegos Olímpicos y en 1985 un terremoto sacudió la Ciudad de México y el pueblo se organizó para rescatar a los atrapados.",
    questions: [
      { q: "¿Qué partido gobernó casi todo el siglo XX?", options: ["El PAN", "El PRI", "El PRD"], answer: 1 },
      { q: "¿En qué año fue el terremoto de la Ciudad de México?", options: ["1968", "1985", "1994"], answer: 1 },
      { q: "¿Qué pasó en 1968 en México?", options: ["La Revolución", "Los Juegos Olímpicos", "La Independencia"], answer: 1 },
    ],
  },
  {
    id: "f6-historia-2", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "historia",
    title: "Geografía: población y migración",
    videoId: "lELd8B3gACo", videoTitle: "Flujos migratorios internacionales", channel: "acervo - aprende_mx",
    objective: "Explicar cómo se distribuye la población y qué es la migración.",
    paragraphs: [
      "La población de México es de más de 120 millones de personas. No vive repartida por igual: hay estados muy poblados como el Estado de México y otros con poca gente como Baja California Sur.",
      "La migración es cuando la gente se muda de un lugar a otro: del campo a la ciudad o de un país a otro, buscando trabajo o una vida mejor. Eso cambia las ciudades: crecen rápido y necesitan más casas, escuelas y servicios.",
    ],
    example: "Mucha gente de los pueblos se muda a Cancún a trabajar en turismo: eso es migración interna, dentro del mismo país.",
    questions: [
      { q: "¿Qué es la migración?", options: ["Mudarse de un lugar a otro", "Quedarse en el mismo lugar", "Viajar de vacaciones"], answer: 0 },
      { q: "¿Cuánta gente vive en México?", options: ["Menos de 50 millones", "Más de 120 millones", "300 millones"], answer: 1 },
      { q: "¿Por qué migra la gente?", options: ["Por trabajo o una vida mejor", "Por aburrimiento nada más", "Por obligación de ley"], answer: 0 },
    ],
  },
  {
    id: "f6-ingles-1", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "ingles",
    title: "Present perfect",
    videoId: "zJt_BqfwU34", videoTitle: "Presente perfecto / Present perfect", channel: "Soy Miguel Idiomas",
    objective: "Usar el present perfect para hablar de experiencias y de algo que acaba de pasar.",
    paragraphs: [
      "El present perfect se forma con have/has + verbo en participio: «I have visited Cancún» (he visitado Cancún). Se usa para experiencias y para cosas que pasaron pero importan ahora.",
      "Con «just» significa «acabo de»: «I have just eaten» (acabo de comer). Con «ever» se pregunta por experiencias: «Have you ever flown?» (¿Alguna vez has volado?).",
    ],
    example: "«She has lived here for 5 years» significa «Ella ha vivido aquí por 5 años»: empezó en el pasado y sigue viviendo aquí.",
    questions: [
      { q: "¿Cómo se forma el present perfect?", options: ["Have/has + participio", "Will + verbo", "Verbo + -ing"], answer: 0 },
      { q: "¿Qué significa «I have just eaten»?", options: ["Voy a comer", "Acabo de comer", "Comí ayer"], answer: 1 },
      { q: "¿Para qué se usa «ever»?", options: ["Para el futuro", "Para preguntar por experiencias", "Para negar"], answer: 1 },
    ],
  },
  {
    id: "f6-ingles-2", band: "f6", level: "secundaria", gradeLabel: "Secundaria", subject: "ingles",
    title: "Future plans: going to y will",
    videoId: "mxpZCs2rnkE", videoTitle: "Futuro con going to y will", channel: "Inglés con Sara",
    objective: "Hablar de planes futuros con going to y de decisiones con will.",
    paragraphs: [
      "«Going to» se usa para planes que ya decidiste: «I'm going to study medicine» (voy a estudiar medicina). «Will» se usa para decisiones del momento o promesas: «I will help you» (te ayudaré).",
      "Para preguntas con going to: «Are you going to travel?» (¿Vas a viajar?). Con will: «Will you come?» (¿Vendrás?).",
    ],
    example: "«I'm going to visit my grandmother tomorrow» es un plan. «I will call you tonight» es una promesa.",
    questions: [
      { q: "¿Qué se usa para planes ya decididos?", options: ["Will", "Going to", "Present simple"], answer: 1 },
      { q: "¿Qué significa «I will help you»?", options: ["Te ayudé", "Te ayudaré", "Te estoy ayudando"], answer: 1 },
      { q: "¿Cómo se pregunta «¿Vas a viajar?»?", options: ["Will you travel?", "Are you going to travel?", "Do you travel?"], answer: 1 },
    ],
  },
);

// ---------- Preparatoria (prepa) ----------
LESSONS.push(
  {
    id: "prepa-matematicas-1", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "matematicas",
    title: "Álgebra: factorización y cuadráticas",
    videoId: "LNw51bNAJIw", videoTitle: "Para qué sirve la factorización", channel: "Matemáticas profe Alex",
    objective: "Factorizar expresiones y resolver ecuaciones cuadráticas.",
    paragraphs: [
      "Factorizar es escribir una expresión como multiplicación de factores: x² + 5x + 6 = (x + 2)(x + 3). Sirve para resolver ecuaciones y simplificar.",
      "Una ecuación cuadrática tiene la forma ax² + bx + c = 0. Se resuelve factorizando o con la fórmula general: x = (−b ± √(b² − 4ac)) / 2a.",
    ],
    example: "x² − 5x + 6 = 0 se factoriza como (x − 2)(x − 3) = 0, así que x = 2 o x = 3.",
    questions: [
      { q: "¿Cuánto es (x + 2)(x + 3)?", options: ["x² + 5x + 6", "x² + 6x + 5", "x² + 3x + 2"], answer: 0 },
      { q: "¿Cuáles son las soluciones de x² − 5x + 6 = 0?", options: ["x = 2 o x = 3", "x = 1 o x = 6", "x = −2 o x = −3"], answer: 0 },
      { q: "¿Qué forma tiene una ecuación cuadrática?", options: ["ax + b = 0", "ax² + bx + c = 0", "a² + b² = c²"], answer: 1 },
    ],
  },
  {
    id: "prepa-matematicas-2", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "matematicas",
    title: "Funciones y gráficas",
    videoId: "Ll7xfe3HoZE", videoTitle: "Qué es función: concepto de función", channel: "Matemáticas profe Alex",
    objective: "Entender qué es una función y leer su gráfica.",
    paragraphs: [
      "Una función es una regla que a cada valor de x le da un solo valor de y. Por ejemplo, f(x) = 2x + 1: si x = 3, f(3) = 7. No puede haber dos valores de y para la misma x.",
      "Su gráfica dibuja esa relación: el eje x es la entrada y el eje y es la salida. Una recta es una función lineal; una parábola es una función cuadrática.",
    ],
    example: "En f(x) = x², si x = 2, f(2) = 4; si x = −2, f(−2) = 4 también. Su gráfica es una parábola.",
    questions: [
      { q: "¿Qué es una función?", options: ["Una operación cualquiera", "Una regla que a cada x le da un solo y", "Un tipo de gráfica"], answer: 1 },
      { q: "¿Cuánto es f(3) si f(x) = 2x + 1?", options: ["6", "7", "8"], answer: 1 },
      { q: "¿Qué gráfica tiene una función cuadrática?", options: ["Una recta", "Una parábola", "Un círculo"], answer: 1 },
    ],
  },
  {
    id: "prepa-matematicas-3", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "matematicas",
    title: "Probabilidad y estadística",
    videoId: "1Dvh2QpL2pw", videoTitle: "Probabilidad fácil desde cero", channel: "Angel Cuesta",
    objective: "Calcular probabilidades y leer promedios y gráficas de datos.",
    paragraphs: [
      "La probabilidad de un evento es: casos favorables entre casos totales. Al lanzar un dado, la probabilidad de sacar un 6 es 1 de 6.",
      "En estadística, la media es el promedio (suma todo y divide entre cuántos son), la mediana es el valor del medio y la moda es el valor que más se repite.",
    ],
    example: "En una bolsa con 3 bolas rojas y 2 azules, la probabilidad de sacar una roja es 3/5 = 60%.",
    questions: [
      { q: "¿Cuál es la probabilidad de sacar un 6 con un dado?", options: ["1/2", "1/6", "1/3"], answer: 1 },
      { q: "¿Qué es la media?", options: ["El valor del medio", "El promedio", "El valor más repetido"], answer: 1 },
      { q: "¿Qué es la moda?", options: ["El promedio", "El valor que más se repite", "El valor mayor"], answer: 1 },
    ],
  },
  {
    id: "prepa-espanol-1", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "espanol",
    title: "El ensayo argumentativo",
    videoId: "I5tgdTkhSVQ", videoTitle: "Cómo hacer un ensayo argumentativo", channel: "RedactorIA",
    objective: "Escribir un ensayo con tesis, argumentos y conclusión.",
    paragraphs: [
      "Un ensayo argumentativo defiende una idea con razones. Tiene 3 partes: introducción (presentas el tema y tu tesis), desarrollo (tus argumentos con ejemplos) y conclusión (cierras con tu idea).",
      "Un buen ensayo también responde al contraargumento: lo que diría quien no está de acuerdo, y por qué tu tesis sigue en pie.",
    ],
    example: "Tesis: «El celular en clase distrae». Argumento: los alumnos revisan redes en vez de escuchar. Ejemplo: un estudio mostró que sin celular la calificación sube.",
    questions: [
      { q: "¿Qué es la tesis de un ensayo?", options: ["La idea que defiendes", "El primer ejemplo", "La conclusión"], answer: 0 },
      { q: "¿Qué lleva el desarrollo?", options: ["Solo la tesis", "Argumentos con ejemplos", "Solo preguntas"], answer: 1 },
      { q: "¿Qué es el contraargumento?", options: ["Lo que diría quien no está de acuerdo", "El resumen", "La introducción"], answer: 0 },
    ],
  },
  {
    id: "prepa-espanol-2", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "espanol",
    title: "Literatura mexicana e hispanoamericana",
    videoId: "k1tlxiLWUAI", videoTitle: "Pedro Páramo y el realismo mágico", channel: "La Página 50",
    objective: "Conocer a los autores clave de la literatura mexicana e hispanoamericana.",
    paragraphs: [
      "La literatura mexicana tiene obras enormes: «Pedro Páramo» de Juan Rulfo, sobre un pueblo de muertos que hablan, y «Los de abajo» de Mariano Azuela, sobre la Revolución.",
      "En Hispanoamérica destacan el realismo mágico: «Cien años de soledad» de Gabriel García Márquez mezcla lo real con lo fantástico, y «La casa de los espíritus» de Isabel Allende hace lo mismo en Chile.",
    ],
    example: "En «Pedro Páramo», el pueblo de Comala está lleno de voces de muertos: lo real y lo fantástico se mezclan sin aviso.",
    questions: [
      { q: "¿Quién escribió «Pedro Páramo»?", options: ["Gabriel García Márquez", "Juan Rulfo", "Octavio Paz"], answer: 1 },
      { q: "¿Qué es el realismo mágico?", options: ["Magia de verdad", "Mezclar lo real con lo fantástico", "Poesía de amor"], answer: 1 },
      { q: "¿Quién escribió «Cien años de soledad»?", options: ["Juan Rulfo", "Isabel Allende", "Gabriel García Márquez"], answer: 2 },
    ],
  },
  {
    id: "prepa-espanol-3", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "espanol",
    title: "Análisis de textos y medios",
    videoId: "UuJLj5Iqz0M", videoTitle: "Los géneros periodísticos", channel: "Puntaje Nacional Chile",
    objective: "Analizar un texto y un medio de comunicación: quién lo dice, para qué y con qué intención.",
    paragraphs: [
      "Analizar un texto es preguntarse: ¿quién lo escribió? ¿Para quién? ¿Con qué intención: informar, convencer o entretener? Y ¿qué recursos usa: datos, emociones, imágenes?",
      "Los medios (tele, redes, periódicos) también tienen intención. Una noticia elige qué mostrar y cómo contarlo. Detectar eso es leer con ojo crítico: no todo lo que se publica es verdad ni es neutral.",
    ],
    example: "Un anuncio que dice «9 de cada 10 dentistas lo recomiendan» usa un dato para convencerte. Pregúntate: ¿quiénes son esos 9 dentistas?",
    questions: [
      { q: "¿Qué se pregunta al analizar un texto?", options: ["Solo si es largo", "Quién lo dice, para qué y con qué intención", "Solo el título"], answer: 1 },
      { q: "¿Qué hacen los medios al contar una noticia?", options: ["Muestran todo sin elegir", "Eligen qué mostrar y cómo contarlo", "Copian la verdad exacta"], answer: 1 },
      { q: "¿Qué es leer con ojo crítico?", options: ["Leer rápido", "No creerse todo sin preguntarse la intención", "Leer solo noticias"], answer: 1 },
    ],
  },
  {
    id: "prepa-ciencias-1", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "ciencias",
    title: "Biología: genética y ADN",
    videoId: "nmZP7BeN1vk", videoTitle: "¿Qué es la genética? ADN y gen", channel: "Mangel Ciencia",
    objective: "Explicar qué es el ADN, los genes y la herencia.",
    paragraphs: [
      "El ADN es la molécula que guarda las instrucciones para construir un ser vivo. Está en el núcleo de cada célula, enrollado en estructuras llamadas cromosomas.",
      "Un gen es un pedazo de ADN que da una instrucción: el color de ojos, el tipo de sangre. Heredamos la mitad de los genes de la mamá y la mitad del papá.",
    ],
    example: "Si tu mamá tiene ojos cafés y tu papá también, es muy probable que tú los tengas cafés: el gen del color café es dominante.",
    questions: [
      { q: "¿Qué es el ADN?", options: ["Una célula", "La molécula con las instrucciones del ser vivo", "Un órgano"], answer: 1 },
      { q: "¿Qué es un gen?", options: ["Un cromosoma entero", "Un pedazo de ADN con una instrucción", "Una proteína"], answer: 1 },
      { q: "¿De quién heredamos los genes?", options: ["Solo de la mamá", "Mitad de cada padre", "Solo del papá"], answer: 1 },
    ],
  },
  {
    id: "prepa-ciencias-2", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "ciencias",
    title: "Física: energía y ondas",
    videoId: "HUMNrISQWf4", videoTitle: "Ondas: amplitud, longitud de onda, periodo y frecuencia", channel: "Server Us Lab's Mx",
    objective: "Describir las ondas: amplitud, longitud de onda, frecuencia y velocidad.",
    paragraphs: [
      "Una onda es una perturbación que viaja: el sonido viaja por el aire y la luz viaja hasta por el vacío. Una onda tiene cresta (lo alto) y valle (lo bajo).",
      "La longitud de onda es la distancia entre dos crestas. La frecuencia es cuántas ondas pasan por segundo (se mide en hertz). La velocidad es frecuencia × longitud de onda.",
    ],
    example: "La luz visible tiene longitud de onda muy corta y frecuencia muy alta. El sonido grave tiene frecuencia baja y el agudo, alta.",
    questions: [
      { q: "¿Qué es la frecuencia de una onda?", options: ["Su altura", "Cuántas ondas pasan por segundo", "Su velocidad"], answer: 1 },
      { q: "¿En qué se mide la frecuencia?", options: ["En metros", "En hertz", "En newtons"], answer: 1 },
      { q: "¿Cómo se calcula la velocidad de una onda?", options: ["Frecuencia × longitud de onda", "Amplitud + frecuencia", "Longitud ÷ amplitud"], answer: 0 },
    ],
  },
  {
    id: "prepa-ciencias-3", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "ciencias",
    title: "Química: enlaces y reacciones",
    videoId: "OpXwatLdyik", videoTitle: "Enlaces químicos explicados fácil", channel: "Aprendiendo Física y Química con Yisus",
    objective: "Explicar los enlaces químicos y qué pasa en una reacción.",
    paragraphs: [
      "Los átomos se unen con enlaces químicos. En el enlace iónico, un átomo le da electrones a otro (como el sodio y el cloro en la sal). En el enlace covalente, comparten electrones (como los dos hidrógenos del agua).",
      "Una reacción química es cuando las sustancias se transforman en otras: los reactivos se rompen y se forman productos. La masa se conserva: nada se crea ni se destruye, solo se transforma.",
    ],
    example: "Al quemar madera, la madera + oxígeno se convierten en ceniza + humo + calor. La masa de todo lo que sale es igual a la de lo que entró.",
    questions: [
      { q: "¿Qué es un enlace iónico?", options: ["Compartir electrones", "Un átomo le da electrones a otro", "Romper moléculas"], answer: 1 },
      { q: "¿Qué pasa en una reacción química?", options: ["Nada cambia", "Las sustancias se transforman en otras", "Se crean átomos nuevos"], answer: 1 },
      { q: "¿Qué se conserva en una reacción?", options: ["La temperatura", "La masa", "El color"], answer: 1 },
    ],
  },
  {
    id: "prepa-historia-1", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "historia",
    title: "México contemporáneo",
    videoId: "ag_YNwEnfYQ", videoTitle: "Recorrido por la historia: México, siglo XX", channel: "@prende_mx (SEP)",
    objective: "Explicar el México de las últimas décadas: democracia, economía y cultura.",
    paragraphs: [
      "El México contemporáneo es el de 1980 hasta hoy. En 2000, por primera vez en 70 años, ganó un partido distinto al PRI: empezó la alternancia y la democracia se fortaleció.",
      "La economía se abrió al mundo con el Tratado de Libre Comercio (1994) y el turismo creció mucho en el Caribe. Al mismo tiempo, el país enfrenta retos: pobreza, desigualdad y violencia.",
    ],
    example: "Cancún, que en 1970 era casi un pueblo de pescadores, hoy recibe millones de turistas al año: el turismo cambió el sureste.",
    questions: [
      { q: "¿Qué pasó en el año 2000 en México?", options: ["Ganó por primera vez un partido distinto al PRI", "Empezó la Revolución", "Se firmó la Independencia"], answer: 0 },
      { q: "¿En qué año se firmó el Tratado de Libre Comercio?", options: ["1985", "1994", "2000"], answer: 1 },
      { q: "¿Qué ciudad creció con el turismo en el sureste?", options: ["Monterrey", "Cancún", "Guadalajara"], answer: 1 },
    ],
  },
  {
    id: "prepa-historia-2", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "historia",
    title: "Sociedad, economía y derechos",
    videoId: "NLAfV4HLYJk", videoTitle: "¿Qué son los derechos humanos?", channel: "OACNUDH América Central",
    objective: "Relacionar economía, sociedad y derechos en México.",
    paragraphs: [
      "La economía es cómo un país produce y reparte su riqueza. En México hay mucha riqueza, pero mal repartida: unos pocos tienen mucho y muchos tienen poco. Eso se llama desigualdad.",
      "Los derechos son las reglas que protegen a todas las personas: el derecho a la salud, a la educación, a votar y a vivir sin violencia. Están en la Constitución y el Estado debe garantizarlos.",
    ],
    example: "El derecho a la educación es gratis y obligatorio: por eso existen escuelas públicas y programas como Prepa en Línea-SEP.",
    questions: [
      { q: "¿Qué es la desigualdad?", options: ["Que todos ganan igual", "Que la riqueza está mal repartida", "Que no hay dinero"], answer: 1 },
      { q: "¿Dónde están escritos los derechos?", options: ["En la Constitución", "En el periódico", "En un cuento"], answer: 0 },
      { q: "¿Qué derecho garantiza la educación?", options: ["La salud", "La educación gratis y obligatoria", "El voto"], answer: 1 },
    ],
  },
  {
    id: "prepa-ingles-1", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "ingles",
    title: "Conditionals: if I were you",
    videoId: "2lt-Ztil7_U", videoTitle: "Segundo condicional en inglés", channel: "Inglés Fácil con Monica Cely",
    objective: "Usar el segundo condicional para hablar de situaciones imaginarias.",
    paragraphs: [
      "El segundo condicional habla de cosas imaginarias o poco probables: «If I were rich, I would travel the world» (si fuera rico, viajaría por el mundo). Se forma con if + pasado simple y would + verbo.",
      "«If I were you» es una frase hecha: significa «si yo fuera tú» y se usa para dar consejos: «If I were you, I would study more» (si yo fuera tú, estudiaría más).",
    ],
    example: "«If I had more time, I would learn French» = «Si tuviera más tiempo, aprendería francés».",
    questions: [
      { q: "¿Cómo se forma el segundo condicional?", options: ["If + presente, will + verbo", "If + pasado simple, would + verbo", "If + pasado, have + participio"], answer: 1 },
      { q: "¿Qué significa «If I were you»?", options: ["Si yo soy tú", "Si yo fuera tú", "Si tú fueras yo"], answer: 1 },
      { q: "¿Qué significa «I would travel»?", options: ["Viajé", "Viajo", "Viajaría"], answer: 2 },
    ],
  },
  {
    id: "prepa-ingles-2", band: "prepa", level: "preparatoria", gradeLabel: "Preparatoria", subject: "ingles",
    title: "Academic English: reading strategies",
    videoId: "sWZ9LNXZSvA", videoTitle: "Cómo mejorar tu lectura y comprensión en inglés", channel: "English with Lucy",
    objective: "Leer textos en inglés con estrategias: skimming, scanning y resumen.",
    paragraphs: [
      "Para leer en inglés sin traducir palabra por palabra, usa skimming: lee rápido el texto para captar la idea general. Luego scanning: busca los datos exactos que necesitas.",
      "Después, resume con tus palabras: ¿de qué trata? ¿Cuál es la idea principal? Si puedes contarlo en 3 frases, lo entendiste. Las palabras que no sepas, adivínalas por el contexto antes de buscarlas.",
    ],
    example: "Antes de leer un texto largo, lee el título y la primera frase de cada párrafo: eso te da la idea general en un minuto.",
    questions: [
      { q: "¿Qué es skimming?", options: ["Leer rápido para captar la idea general", "Buscar un dato exacto", "Traducir palabra por palabra"], answer: 0 },
      { q: "¿Qué es scanning?", options: ["Leer lento todo", "Buscar los datos exactos que necesitas", "Resumir"], answer: 1 },
      { q: "¿Cómo sabes que entendiste un texto?", options: ["Si lo leíste rápido", "Si lo resumes con tus palabras", "Si conoces todas las palabras"], answer: 1 },
    ],
  },
);
