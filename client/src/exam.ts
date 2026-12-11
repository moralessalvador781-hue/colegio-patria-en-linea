// Colegio Patria en Línea — generador de exámenes de preparación.
// Como en la app original: el examen NO es una lista fija. Cada intento
// genera 15 preguntas: 10 mixtas del banco fijo de la banda (las 3
// preguntas fijas de cada lección de la banda, revueltas) + 5 de
// matemáticas generadas al azar según el grado. Tiempo límite: 20 minutos.
// Resultado: ≥80% Sobresaliente, ≥50% Aprobado, <50% A repasar.
import { LESSONS, type Band, type LessonQuestion } from "./content";

export interface ExamQuestion extends LessonQuestion {
  lessonId: string;
  lessonTitle: string;
  why?: string;
}

export const EXAM_MINUTES = 20;
export const EXAM_TOTAL = 15;

export function examLabel(score: number, total: number): { label: string; text: string } {
  const pct = total === 0 ? 0 : (score / total) * 100;
  if (pct >= 80) return { label: "Sobresaliente", text: "Excelente trabajo." };
  if (pct >= 50) return { label: "Aprobado", text: "Buen desempeño. Continúa así." };
  return { label: "A repasar", text: "Es necesario repasar este tema." };
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i] as T;
    a[i] = a[j] as T;
    a[j] = tmp;
  }
  return a;
}

function ri(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)] as T;
}

function withDistractors(correct: number, near: number[]): [string, string, string] {
  const opts = new Set<number>([correct]);
  for (const n of near) if (n !== correct && opts.size < 3) opts.add(n);
  let d = 1;
  while (opts.size < 3) {
    opts.add(correct + d);
    d++;
  }
  return shuffle([...opts]).map(String) as [string, string, string];
}

function numQ(q: string, correct: number, near: number[], why: string, lessonTitle: string): ExamQuestion {
  const options = withDistractors(correct, near);
  return { q, options, answer: options.indexOf(String(correct)), lessonId: "", lessonTitle, why };
}

/** Preguntas de matemáticas generadas según el grado (como practice.ts). */
export function generateMathQuestions(band: Band, count: number): ExamQuestion[] {
  const out: ExamQuestion[] = [];
  const seen = new Set<string>();
  let tries = 0;
  while (out.length < count && tries < 200) {
    tries++;
    let q: ExamQuestion | null = null;
    if (band === "f3") {
      const a = ri(2, 20);
      const b = ri(2, 20);
      if (Math.random() < 0.5) {
        q = numQ(`¿Cuánto es ${a} + ${b}?`, a + b, [a + b + 1, a + b - 1, a + b + 10], `${a} + ${b} = ${a + b}.`, "Sumas y restas");
      } else if (a > b) {
        q = numQ(`¿Cuánto es ${a} − ${b}?`, a - b, [a - b + 1, a - b - 1, a - b + 10], `${a} − ${b} = ${a - b}.`, "Sumas y restas");
      }
    } else if (band === "f4") {
      const kind = Math.random();
      if (kind < 0.4) {
        const a = ri(2, 9);
        const b = ri(2, 9);
        q = numQ(`¿Cuánto es ${a} × ${b}?`, a * b, [a * b + a, a * b - a, a * b + 10], `${a} × ${b} = ${a * b}.`, "Multiplicación");
      } else if (kind < 0.7) {
        const a = ri(100, 900);
        const b = ri(100, 900);
        q = numQ(`¿Cuánto es ${a} + ${b}?`, a + b, [a + b + 10, a + b - 10, a + b + 100], `${a} + ${b} = ${a + b}.`, "Sumas de 3 cifras");
      } else {
        const d = pick([24, 36, 48, 60, 80, 100]);
        const half = d / 2;
        q = numQ(`¿Cuánto es la mitad de ${d}?`, half, [half + 2, half - 2, d], `La mitad de ${d} es ${d} ÷ 2 = ${half}.`, "Mitades y cuartos");
      }
    } else if (band === "f5") {
      const kind = Math.random();
      if (kind < 0.3) {
        const base = pick([100, 200, 300, 400, 500, 800]);
        const pct = pick([10, 20, 25, 50]);
        const v = (base * pct) / 100;
        q = numQ(`¿Cuánto es el ${pct}% de ${base}?`, v, [v + 10, v - 10, v + base / 10], `El ${pct}% de ${base} es (${pct} × ${base}) ÷ 100 = ${v}.`, "Porcentajes");
      } else if (kind < 0.6) {
        const l = ri(2, 12);
        const w = ri(2, 9);
        q = numQ(`¿Cuál es el área de un rectángulo de ${l} × ${w}?`, l * w, [l * w + l, l * w - w, 2 * (l + w)], `Área = largo × ancho = ${l} × ${w} = ${l * w}.`, "Área y perímetro");
      } else if (kind < 0.8) {
        const a = ri(1, 9);
        const b = ri(1, 9);
        const v = Math.round((a + b / 10 + (ri(1, 9) / 10)) * 10) / 10;
        q = numQ(`¿Cuánto es ${a}.${ri(1, 9)} + ${b}.${ri(1, 9)}? (aproxima a un decimal)`, v, [v + 1, v - 1, v + 0.5], `Suma los enteros y luego los decimales.`, "Decimales");
      } else {
        const total = pick([60, 90, 120, 150, 240]);
        const num = pick([1, 2, 3]);
        const den = pick([2, 3, 4]);
        const v = (total * num) / den;
        q = numQ(`¿Cuánto es ${num}/${den} de ${total}?`, v, [v + 10, v - 10, v * 2], `${num}/${den} de ${total} = (${total} ÷ ${den}) × ${num} = ${v}.`, "Fracciones");
      }
    } else if (band === "f6") {
      const kind = Math.random();
      if (kind < 0.25) {
        const a = ri(-9, 9);
        const b = ri(-9, 9);
        q = numQ(`¿Cuánto es (${a}) + (${b})?`, a + b, [a + b + 2, a + b - 2, a - b], `Suma los números con su signo: ${a} + ${b} = ${a + b}.`, "Números con signo");
      } else if (kind < 0.5) {
        const a = ri(2, 15);
        const x = ri(2, 12);
        q = numQ(`¿Cuánto vale x si x + ${a} = ${x + a}?`, x, [x + 1, x - 1, x + a], `x = ${x + a} − ${a} = ${x}.`, "Ecuaciones");
      } else if (kind < 0.7) {
        const price = pick([20, 25, 40, 50]);
        const n = pick([3, 4, 5, 6]);
        const total = price * n;
        q = numQ(`Si ${n} cuadernos cuestan $${total}, ¿cuánto cuesta 1 cuaderno?`, price, [price + 5, price - 5, total], `$${total} ÷ ${n} = $${price}.`, "Regla de tres");
      } else if (kind < 0.9) {
        const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]);
        q = numQ(`En un triángulo rectángulo con catetos ${a} y ${b}, ¿cuánto mide la hipotenusa?`, c, [c + 1, c - 1, a + b], `${a}² + ${b}² = ${a * a + b * b} = ${c}², así que la hipotenusa es ${c}.`, "Teorema de Pitágoras");
      } else {
        const base = ri(2, 9);
        const exp = pick([2, 3]);
        const v = Math.pow(base, exp);
        q = numQ(`¿Cuánto es ${base}²${exp === 3 ? " × " + base : ""}?`, v, [v + base, v - base, base * exp], `${base}^${exp} = ${v}.`, "Potencias");
      }
    } else {
      const kind = Math.random();
      if (kind < 0.25) {
        const m = ri(2, 5);
        const b = ri(1, 9);
        const x = ri(1, 9);
        const v = m * x + b;
        q = numQ(`Si f(x) = ${m}x + ${b}, ¿cuánto es f(${x})?`, v, [v + m, v - m, m * x], `f(${x}) = ${m} × ${x} + ${b} = ${v}.`, "Funciones");
      } else if (kind < 0.5) {
        const r1 = ri(1, 6);
        const r2 = ri(1, 6);
        q = numQ(`¿Cuáles son las raíces de (x − ${r1})(x − ${r2}) = 0?`, r1, [r1 + 1, r2, r1 + r2], `Cada factor vale cero: x = ${r1} o x = ${r2}.`, "Ecuaciones cuadráticas");
      } else if (kind < 0.7) {
        const red = pick([2, 3, 4]);
        const blue = pick([2, 3, 4]);
        const total = red + blue;
        const g = (a: number, b: number): number => (b === 0 ? a : g(b, a % b));
        const d = g(red, total);
        q = numQ(`En una urna hay ${red} bolas rojas y ${blue} azules. ¿Cuál es la probabilidad de sacar una roja?`, red / d, [red, total, blue], `Probabilidad = ${red}/${total} = ${red / d}/${total / d}.`, "Probabilidad");
        // La respuesta numérica aquí es fraccionaria; usar texto de fracción.
        const frac = `${red / d}/${total / d}`;
        const opts = shuffle([frac, `${red}/${total}`, `${blue}/${total}`]);
        q = { q: `En una urna hay ${red} bolas rojas y ${blue} azules. ¿Cuál es la probabilidad de sacar una roja?`, options: opts as [string, string, string], answer: opts.indexOf(frac), lessonId: "", lessonTitle: "Probabilidad", why: `Probabilidad = casos favorables entre casos totales = ${red}/${total} = ${frac}.` };
      } else if (kind < 0.85) {
        const vals = [ri(5, 20), ri(5, 20), ri(5, 20), ri(5, 20)];
        const avg = vals.reduce((a, b) => a + b, 0) / 4;
        q = numQ(`¿Cuál es el promedio de ${vals.join(", ")}?`, avg, [avg + 1, avg - 1, avg + 2], `Suma = ${vals.reduce((a, b) => a + b, 0)}; entre 4 = ${avg}.`, "Estadística");
      } else {
        const price = pick([100, 200, 400, 500]);
        const pct = pick([10, 20, 25]);
        const v = price + (price * pct) / 100;
        q = numQ(`Un producto de $${price} sube ${pct}%. ¿Cuánto cuesta ahora?`, v, [v + 10, v - 10, price], `Aumento = $${(price * pct) / 100}; precio nuevo = $${v}.`, "Porcentajes");
      }
    }
    if (q && !seen.has(q.q)) {
      seen.add(q.q);
      out.push(q);
    }
  }
  return out;
}

export function generateExam(band: Band): ExamQuestion[] {
  const lessons = LESSONS.filter((l) => l.band === band);
  const all: ExamQuestion[] = [];
  for (const l of lessons) {
    for (const q of l.questions) {
      all.push({ ...q, lessonId: l.id, lessonTitle: l.title });
    }
  }
  const mixed = shuffle(all).slice(0, 10);
  const math = generateMathQuestions(band, 5);
  return shuffle([...mixed, ...math]);
}

/** Práctica tipo examen: 10 de matemáticas + 8 mixtas, sin tiempo. */
export function generatePractice(band: Band): ExamQuestion[] {
  const lessons = LESSONS.filter((l) => l.band === band);
  const all: ExamQuestion[] = [];
  for (const l of lessons) {
    for (const q of l.questions) {
      all.push({ ...q, lessonId: l.id, lessonTitle: l.title });
    }
  }
  const mixed = shuffle(all).slice(0, 8);
  const math = generateMathQuestions(band, 10);
  return shuffle([...mixed, ...math]);
}
