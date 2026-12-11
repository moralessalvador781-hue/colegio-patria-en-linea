// Colegio Patria en Línea — maestro virtual por materia.
// Responde dudas en español sencillo, sin palabras difíciles.
// Es una base de respuestas local (sin IA externa): busca palabras
// clave de la pregunta en la base de la materia y devuelve la
// respuesta más cercana. Si no encuentra nada, lo dice claro y
// sugiere la lección donde se ve el tema.

export type Subject = "matematicas" | "espanol" | "ciencias" | "historia" | "ingles";

const ANSWERS: Record<Subject, { keys: string[]; answer: string }[]> = {
  matematicas: [
    {
      keys: ["suma", "sumar"],
      answer:
        "Sumar es juntar dos cantidades. Ejemplo: 7 + 5 = 12. Si tienes 7 canicas y te dan 5 más, tienes 12 canicas. Practica con números pequeños primero y luego con números más grandes.",
    },
    {
      keys: ["resta", "restar", "quitar"],
      answer:
        "Restar es quitar una cantidad de otra. Ejemplo: 10 − 4 = 6. Si tienes 10 canicas y regalas 4, te quedan 6. El número de arriba es el que pierde, el de abajo es lo que se quita.",
    },
    {
      keys: ["multiplic", "tabla"],
      answer:
        "Multiplicar es sumar muchas veces el mismo número. Ejemplo: 4 × 3 es lo mismo que 4 + 4 + 4 = 12. Las tablas se aprenden de poco en poco: primero la del 2, luego la del 3, y así.",
    },
    {
      keys: ["fracci", "mitad", "cuarto"],
      answer:
        "Una fracción es una parte de un entero. 1/2 es la mitad y 1/4 es un cuarto. Si partes una pizza en 4 pedazos iguales y comes 1, comiste 1/4 de la pizza.",
    },
    {
      keys: ["ecuaci", "incognita", "despejar"],
      answer:
        "Una ecuación es una igualdad con un número que no conoces, la x. Para encontrarla, pasa los números al otro lado cambiando su signo. Ejemplo: x + 5 = 12, entonces x = 12 − 5 = 7.",
    },
    {
      keys: ["pitagoras", "triangulo rectangulo", "hipotenusa"],
      answer:
        "El teorema de Pitágoras dice que en un triángulo rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos: a² + b² = c². Sirve para hallar el lado que falta de un triángulo con un ángulo de 90°.",
    },
    {
      keys: ["porcentaje", "por ciento"],
      answer:
        "Un porcentaje es una parte de 100. El 50% es la mitad, el 25% es un cuarto. Para sacar el 10% de 200, divide 200 entre 10: son 20.",
    },
    {
      keys: ["area", "perimetro"],
      answer:
        "El perímetro es la suma de todos los lados de una figura (su contorno). El área es lo que cabe dentro. Para un rectángulo: perímetro = 2 × (largo + ancho) y área = largo × ancho.",
    },
    {
      keys: ["regla de tres", "proporcionalidad"],
      answer:
        "La regla de tres sirve cuando dos cantidades crecen juntas. Ejemplo: si 2 kilos cuestan $40, 5 kilos cuestan (5 × 40) ÷ 2 = $100. Multiplica cruzado y divide.",
    },
    {
      keys: ["probabilidad"],
      answer:
        "La probabilidad es qué tan posible es que pase algo. Se calcula: casos que te sirven entre casos totales. Si lanzas una moneda, la probabilidad de que caiga águila es 1 de 2, o sea 50%.",
    },
  ],
  espanol: [
    {
      keys: ["sustantivo", "nombre"],
      answer:
        "El sustantivo es la palabra que nombra personas, animales, cosas o lugares. Ejemplos: casa, perro, María, México. Hay sustantivos comunes (perro) y propios (Firulais), que se escriben con mayúscula.",
    },
    {
      keys: ["verbo"],
      answer:
        "El verbo es la palabra que dice la acción: correr, comer, estudiar. Cambia según quién lo hace y cuándo: yo corro, tú corres, ayer corrí. Los verbos terminan en -ar, -er o -ir.",
    },
    {
      keys: ["oracion", "sujeto", "predicado"],
      answer:
        "Una oración tiene dos partes: el sujeto (de quién se habla) y el predicado (lo que se dice de él). En «El perro ladra», el sujeto es «El perro» y el predicado es «ladra».",
    },
    {
      keys: ["aguda", "grave", "esdrujula", "acento", "tilde"],
      answer:
        "Las palabras agudas llevan el golpe de voz en la última sílaba y llevan tilde si terminan en n, s o vocal (camión). Las graves, en la penúltima (árbol). Las esdrújulas, en la antepenúltima y siempre llevan tilde (pájaro).",
    },
    {
      keys: ["puntuacion", "punto", "coma"],
      answer:
        "El punto cierra una idea. La coma marca una pausa corta dentro de la oración. Los signos de interrogación (¿?) son para preguntar y los de admiración (¡!) para exclamar.",
    },
    {
      keys: ["ensayo", "argumentar", "tesis"],
      answer:
        "Un ensayo argumentativo defiende una idea con razones. Tiene tesis (lo que opinas), argumentos (tus razones) y conclusión. Ejemplo de tesis: «La lectura mejora la memoria». Luego das 2 o 3 razones que lo prueben.",
    },
    {
      keys: ["cuento", "novela", "literatura"],
      answer:
        "El cuento es una historia corta con pocos personajes. La novela es más larga, con más personajes y capítulos. Los dos son textos literarios: cuentan una historia inventada.",
    },
    {
      keys: ["comprension", "comprender", "leer"],
      answer:
        "Para comprender lo que lees: lee despacio, subraya las ideas principales, pregúntate qué quiso decir el autor y resume con tus palabras al final. Si una palabra no la entiendes, busca su significado por el contexto.",
    },
  ],
  ciencias: [
    {
      keys: ["celula", "célula"],
      answer:
        "La célula es la parte más pequeña con vida. Todos los seres vivos están hechos de células. Tiene núcleo (el centro de control), citoplasma y membrana (la piel que la envuelve).",
    },
    {
      keys: ["ciclo del agua", "evaporacion", "lluvia"],
      answer:
        "El ciclo del agua tiene 4 pasos: el sol evapora el agua de mares y ríos, el vapor sube y se condensa en nubes, cae como lluvia y vuelve al mar. Así el agua se recicla una y otra vez.",
    },
    {
      keys: ["sistema solar", "planeta"],
      answer:
        "El sistema solar tiene al Sol en el centro y 8 planetas girando a su alrededor. La Tierra es el tercer planeta y el único con vida que conocemos. La Luna gira alrededor de la Tierra.",
    },
    {
      keys: ["ecosistema", "cadena alimentaria"],
      answer:
        "Un ecosistema es un lugar con seres vivos y su ambiente: un bosque, un desierto, el mar. En la cadena alimentaria, las plantas producen comida, los herbívoros las comen y los carnívoros comen herbívoros.",
    },
    {
      keys: ["fuerza", "movimiento", "newton"],
      answer:
        "Una fuerza es un empujón o un jalón que cambia el movimiento de algo. La gravedad es la fuerza que jala todo hacia la Tierra. Si empujas algo, se mueve; si lo jalas, viene hacia ti.",
    },
    {
      keys: ["atomo", "tabla periodica", "elemento"],
      answer:
        "El átomo es la parte más pequeña de la materia. Tiene protones y neutrones en el centro (núcleo) y electrones girando alrededor. La tabla periódica ordena todos los elementos, como el oxígeno y el hierro.",
    },
    {
      keys: ["adn", "genetica", "gen"],
      answer:
        "El ADN es el manual de instrucciones que llevamos en cada célula. Dice cómo eres: tu color de ojos, tu estatura. Los genes son pedazos de ese manual que se heredan de los papás.",
    },
    {
      keys: ["materia", "estados", "solido", "liquido", "gas"],
      answer:
        "La materia es todo lo que ocupa un lugar. Tiene 3 estados: sólido (hielo, con forma fija), líquido (agua, toma la forma del recipiente) y gas (vapor, se expande). Con calor o frío, la materia cambia de estado.",
    },
    {
      keys: ["seres vivos", "ser vivo"],
      answer:
        "Los seres vivos nacen, crecen, se reproducen y mueren. Respiran y se alimentan. Los seres no vivos, como una piedra o una mesa, no hacen nada de eso.",
    },
    {
      keys: ["energia", "onda"],
      answer:
        "La energía es lo que hace que las cosas se muevan o cambien. La luz y el sonido viajan en ondas. Una onda tiene cresta (lo alto) y valle (lo bajo).",
    },
  ],
  historia: [
    {
      keys: ["independencia"],
      answer:
        "La Independencia de México empezó el 16 de septiembre de 1810, cuando Miguel Hidalgo dio el Grito de Dolores. Terminó en 1821. México dejó de ser colonia de España y se volvió un país libre.",
    },
    {
      keys: ["revolucion"],
      answer:
        "La Revolución Mexicana empezó el 20 de noviembre de 1910. El pueblo se levantó contra Porfirio Díaz, que llevaba más de 30 años en el poder. De ahí salieron la Constitución de 1917 y el reparto de tierras.",
    },
    {
      keys: ["prehispanico", "maya", "mexica", "azteca"],
      answer:
        "Antes de la llegada de los españoles, en México vivían grandes culturas: los mayas en el sureste, con sus pirámides y su calendario, y los mexicas en el centro, con su capital Tenochtitlan, donde hoy está la Ciudad de México.",
    },
    {
      keys: ["bandera", "simbolos", "escudo", "himno"],
      answer:
        "Los símbolos de México son tres: la Bandera (verde, blanco y rojo con el águila sobre el nopal), el Escudo (el águila devorando una serpiente) y el Himno Nacional (la canción que se canta en ceremonias).",
    },
    {
      keys: ["siglo xx", "siglo 20"],
      answer:
        "El siglo XX en México (1901–2000) tuvo la Revolución, la creación del PRI, el crecimiento de las ciudades, el terremoto de 1985 y la llegada de la democracia con elecciones más libres al final del siglo.",
    },
    {
      keys: ["contemporaneo", "actual"],
      answer:
        "El México contemporáneo es el de las últimas décadas: un país con democracia, con ciudades grandes, con retos como la pobreza y la violencia, y con una cultura muy rica que se conoce en todo el mundo.",
    },
    {
      keys: ["geografia", "poblacion", "migracion"],
      answer:
        "La geografía estudia el territorio y la gente que vive en él. La población de México es de más de 120 millones de personas. La migración es cuando la gente se muda de un lugar a otro buscando trabajo o una vida mejor.",
    },
    {
      keys: ["familia", "comunidad"],
      answer:
        "Tu familia es el grupo de personas con las que vives y te quieren. Tu comunidad es el lugar donde vives: tu colonia, tu pueblo o tu ciudad, con sus vecinos, su escuela y sus costumbres.",
    },
  ],
  ingles: [
    {
      keys: ["present perfect", "presente perfecto"],
      answer:
        "El present perfect se usa para hablar de algo que pasó en el pasado pero importa ahora. Se forma con have/has + verbo en participio: «I have eaten» (ya comí). Si la acción ya terminó y no importa ahora, se usa el past simple.",
    },
    {
      keys: ["past simple", "pasado simple"],
      answer:
        "El past simple habla de acciones terminadas en el pasado: «I visited my grandmother yesterday» (visité a mi abuela ayer). Casi siempre lleva una palabra de tiempo: yesterday, last week, ago.",
    },
    {
      keys: ["going to", "will", "futuro"],
      answer:
        "Para el futuro en inglés hay dos formas comunes: «going to» para planes (I'm going to study = voy a estudiar) y «will» para decisiones del momento (I will help you = te ayudaré).",
    },
    {
      keys: ["conditional", "if i were"],
      answer:
        "El segundo condicional habla de cosas imaginarias: «If I were rich, I would travel» (si fuera rico, viajaría). Se usa if + pasado simple y would + verbo.",
    },
    {
      keys: ["comparative", "comparativo", "bigger"],
      answer:
        "Los comparativos comparan dos cosas: «bigger» (más grande), «faster» (más rápido). Se forman con -er o con «more»: «more beautiful» (más bonito). Para decir «el más», se usa «the biggest».",
    },
    {
      keys: ["colors", "numbers", "colores", "numeros"],
      answer:
        "Colors: red (rojo), blue (azul), green (verde), yellow (amarillo). Numbers: one (uno), two (dos), three (tres), four (cuatro), five (cinco). Practica diciendo el color de las cosas que ves.",
    },
    {
      keys: ["animals", "family", "animales", "familia"],
      answer:
        "Animals: dog (perro), cat (gato), bird (pájaro), fish (pez). Family: mother (mamá), father (papá), brother (hermano), sister (hermana).",
    },
    {
      keys: ["rutina", "routine", "my day"],
      answer:
        "Para hablar de tu día en inglés usa el presente simple: «I wake up at 7» (me levanto a las 7), «I eat breakfast» (desayuno), «I go to school» (voy a la escuela).",
    },
  ],
};

const GENERIC: Record<Subject, string> = {
  matematicas:
    "Buena pregunta. En matemáticas lo mejor es ir paso a paso: entiende el ejemplo de la lección, hazlo tú solo y luego intenta uno parecido. Si me dices el tema exacto (sumas, fracciones, ecuaciones), te lo explico con un ejemplo.",
  espanol:
    "Buena pregunta. En español ayuda mucho leer en voz alta y escribir el ejemplo con tus palabras. Si me dices el tema exacto (verbos, ortografía, ensayo), te lo explico con un ejemplo.",
  ciencias:
    "Buena pregunta. En ciencias todo se entiende mejor con un ejemplo de la vida diaria. Si me dices el tema exacto (la célula, el agua, la fuerza), te lo explico con un ejemplo.",
  historia:
    "Buena pregunta. En historia ayuda poner los hechos en orden: qué pasó primero y qué pasó después. Si me dices el tema exacto (Independencia, Revolución, mayas), te lo explico.",
  ingles:
    "Good question. En inglés lo mejor es practicar con frases cortas todos los días. Si me dices el tema exacto (present perfect, comparatives, rutinas), te lo explico con ejemplos.",
};

export function askTeacher(subject: string, question: string): string {
  const s = (subject || "").toLowerCase();
  const key = (Object.keys(ANSWERS) as Subject[]).find((k) => s.includes(k) || (k === "historia" && s.includes("geografia")));
  const list = key ? ANSWERS[key] : ANSWERS.espanol;
  const q = question.toLowerCase();
  let best: { keys: string[]; answer: string } | null = null;
  let bestScore = 0;
  for (const entry of list) {
    let score = 0;
    for (const k of entry.keys) if (q.includes(k)) score += k.length;
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  if (best && bestScore > 0) return best.answer;
  return GENERIC[key ?? "espanol"];
}
