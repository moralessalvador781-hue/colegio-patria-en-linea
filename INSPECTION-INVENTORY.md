# Inventario detallado de contenido — Colegio Patria en Línea

**Artefacto:** `instituto-nova-tech` (Colegio Patria en Línea)
**Fecha de inspección:** 2026-12-11
**Método:** `artifact.inspect` no está disponible en este agente (la herramienta no existe en su lista), por lo que la inspección se hizo por lectura directa, sin modificar nada, de los archivos fuente del artefacto en `~/workspace/ts-spaces/instituto-nova-tech/client/src/`: `curriculum.ts` (62 lecciones, maestros, niveles), `videos.ts`, `voices.ts`, `practice.ts`, `tour.tsx` y `App.tsx` (textos de venta). Los datos de lecciones, videos y voces se extrajeron por programa desde los archivos fuente, sin transcripción manual. Los archivos MP3 se verificaron en disco en `client/src/assets/voz/`.

## Resumen

- **Lecciones:** 62 (todas con título, objetivo, 2 párrafos, ejemplo y 3 preguntas fijas)
- **Videos de YouTube:** 62 (un ID exacto por lección)
- **Maestros virtuales:** 5 (uno por materia)
- **Archivos de voz MP3:** 62 de lección + 5 saludos = 67 archivos verificados en disco
- **Pasos del recorrido de bienvenida:** 6
- **Examen de preparación:** 15 preguntas (10 mixtas + 5 de matemáticas), límite de 20 minutos
- **Precios:** $240 MXN por clase suelta de una hora · $849 MXN/mes
- **Garantía / reembolso:** no verificado — no hay ningún texto de garantía ni de reembolso en `App.tsx`
- **Nota sobre validez SEP:** no verificado — no hay ninguna mención a SEP, INEA, CENEVAL, validez oficial ni certificado en `App.tsx` ni en `curriculum.ts`

## 1. Niveles, grados y materias

### Niveles

| Nivel | Edades | Descripción |
|---|---|---|
| Primaria | 1° a 6° grado | Clases y lecciones de lectura, escritura, matemáticas, ciencias, historia e inglés, grado por grado. |
| Secundaria | 1° a 3° grado | Álgebra, biología, física, química, historia e inglés con maestros virtuales por asignatura. |
| Preparatoria | Semestres 1 a 6 | Preparatoria completa en línea: clases, lecciones, exámenes de preparación y maestros virtuales. |

### Grados (15)

| ID | Nivel | N.º | Etiqueta | Banda | Meta |
|---|---|---|---|---|---|
| p1 | primaria | 1 | 1° de primaria | f3 | Base de lectura, escritura y cuentas para empezar tu primaria con paso firme. |
| p2 | primaria | 2 | 2° de primaria | f3 | Leer con fluidez y dominar sumas y restas con decenas. |
| p3 | primaria | 3 | 3° de primaria | f4 | Dominar las tablas de multiplicar y comprender lo que lee. |
| p4 | primaria | 4 | 4° de primaria | f4 | Fracciones, medición y la historia de México desde sus raíces. |
| p5 | primaria | 5 | 5° de primaria | f5 | Decimales, porcentajes y redactar textos con orden y claridad. |
| p6 | primaria | 6 | 6° de primaria | f5 | Cerrar tu primaria listo para secundaria: área, porcentajes y textos. |
| s1 | secundaria | 1 | 1° de secundaria | f6 | Números con signo, biología y argumentar con razones. |
| s2 | secundaria | 2 | 2° de secundaria | f6 | Proporcionalidad, física y literatura que se disfruta. |
| s3 | secundaria | 3 | 3° de secundaria | f6 | Química, geometría y prepararse para la prepa. |
| pre1 | prepa | 1 | Prepa · Semestre 1 | prepa | Álgebra, lectura crítica y bases de ciencias. |
| pre2 | prepa | 2 | Prepa · Semestre 2 | prepa | Funciones, ensayo y biología celular. |
| pre3 | prepa | 3 | Prepa · Semestre 3 | prepa | Geometría analítica, física y literatura. |
| pre4 | prepa | 4 | Prepa · Semestre 4 | prepa | Probabilidad, química y sociedad contemporánea. |
| pre5 | prepa | 5 | Prepa · Semestre 5 | prepa | Cálculo introductorio y argumentación académica. |
| pre6 | prepa | 6 | Prepa · Semestre 6 | prepa | Repaso final de preparatoria, listo para seguir a la universidad. |

### Materias (5)

| ID | Nombre | Color | Color suave | Glifo |
|---|---|---|---|---|
| matematicas | Matemáticas | #0a1f44 | #e8ecf3 | ∑ |
| espanol | Español | #6e1423 | #f3e8ea | Aa |
| ciencias | Ciencias | #1c4d3a | #e6efe9 | Ci |
| historia | Historia y Geografía | #7a5210 | #f4ecdc | Hg |
| ingles | Inglés | #333d63 | #e9ebf2 | En |

### Lecciones por banda

| Banda | Grados que la usan | N.º de lecciones |
|---|---|---|
| f3 — Fase 3 (1°–2° primaria) | 1° de primaria, 2° de primaria | 12 |
| f4 — Fase 4 (3°–4° primaria) | 3° de primaria, 4° de primaria | 12 |
| f5 — Fase 5 (5°–6° primaria) | 5° de primaria, 6° de primaria | 12 |
| f6 — Fase 6 (secundaria) | 1° de secundaria, 2° de secundaria, 3° de secundaria | 13 |
| prepa — Preparatoria | Prepa · Semestre 1, Prepa · Semestre 2, Prepa · Semestre 3, Prepa · Semestre 4, Prepa · Semestre 5, Prepa · Semestre 6 | 13 |

## 2. Lecciones (62) — tabla resumen

La primera opción de cada pregunta es la correcta en `curriculum.ts`; la pantalla revuelve las opciones al mostrarlas.

| # | ID | Banda | Materia | Título | Objetivo |
|---|---|---|---|---|---|
| 1 | `f3-matematicas-1` | f3 | Matemáticas | Sumar hasta el 20 | Sumar dos números contando y completando la decena. |
| 2 | `f3-matematicas-2` | f3 | Matemáticas | Restar quitando | Restar contando hacia atrás y pensando cuánto falta. |
| 3 | `f3-matematicas-3` | f3 | Matemáticas | Decenas y unidades | Entender que los números se forman con decenas y unidades. |
| 4 | `f3-espanol-1` | f3 | Español | Vocales y sílabas | Reconocer las vocales y separar palabras en sílabas. |
| 5 | `f3-espanol-2` | f3 | Español | Sustantivos: nombrar el mundo | Identificar palabras que nombran personas, animales y cosas. |
| 6 | `f3-espanol-3` | f3 | Español | La oración y el punto | Escribir oraciones completas con mayúscula y punto final. |
| 7 | `f3-ciencias-1` | f3 | Ciencias | Seres vivos y no vivos | Distinguir lo que tiene vida de lo que no la tiene. |
| 8 | `f3-ciencias-2` | f3 | Ciencias | Mi cuerpo y los sentidos | Conocer los cinco sentidos y cuidar el cuerpo. |
| 9 | `f3-historia-1` | f3 | Historia y Geografía | Mi familia y mi comunidad | Reconocer a las personas y lugares de su comunidad. |
| 10 | `f3-historia-2` | f3 | Historia y Geografía | Los símbolos de México | Conocer la bandera, el escudo y el himno nacional. |
| 11 | `f3-ingles-1` | f3 | Inglés | Colors and numbers | Decir los colores y contar del 1 al 10 en inglés. |
| 12 | `f3-ingles-2` | f3 | Inglés | Animals and family | Nombrar animales y miembros de la familia en inglés. |
| 13 | `f4-matematicas-1` | f4 | Matemáticas | Multiplicar es sumar muchas veces | Entender la multiplicación como suma repetida. |
| 14 | `f4-matematicas-2` | f4 | Matemáticas | Fracciones: mitades y cuartos | Reconocer fracciones como partes iguales de un entero. |
| 15 | `f4-matematicas-3` | f4 | Matemáticas | Medir: metros, litros y kilos | Usar las unidades de medida de longitud, capacidad y masa. |
| 16 | `f4-espanol-1` | f4 | Español | Verbos en acción | Identificar verbos y usarlos en presente, pasado y futuro. |
| 17 | `f4-espanol-2` | f4 | Español | Comprender lo que lees | Encontrar la idea principal de un texto corto. |
| 18 | `f4-espanol-3` | f4 | Español | Palabras agudas, graves y esdrújulas | Clasificar palabras según su sílaba tónica. |
| 19 | `f4-ciencias-1` | f4 | Ciencias | El ciclo del agua | Explicar cómo el agua se evapora, se condensa y llueve. |
| 20 | `f4-ciencias-2` | f4 | Ciencias | Ecosistemas y cadenas alimentarias | Entender cómo los seres vivos dependen unos de otros. |
| 21 | `f4-historia-1` | f4 | Historia y Geografía | México prehispánico: mayas y mexicas | Conocer dos grandes culturas del México antiguo. |
| 22 | `f4-historia-2` | f4 | Historia y Geografía | La Independencia de México | Saber cómo y cuándo México se independizó de España. |
| 23 | `f4-ingles-1` | f4 | Inglés | My day: rutinas en inglés | Hablar de rutinas diarias con el presente simple. |
| 24 | `f4-ingles-2` | f4 | Inglés | Food and likes | Decir qué comida te gusta y cuál no, en inglés. |
| 25 | `f5-matematicas-1` | f5 | Matemáticas | Fracciones y decimales | Convertir fracciones en decimales y operar con dinero. |
| 26 | `f5-matematicas-2` | f5 | Matemáticas | Porcentajes en la vida diaria | Calcular descuentos y porcentajes sencillos. |
| 27 | `f5-matematicas-3` | f5 | Matemáticas | Área y perímetro | Medir el contorno y la superficie de rectángulos. |
| 28 | `f5-espanol-1` | f5 | Español | Tipos de texto: cuento, noticia y poema | Distinguir textos narrativos, informativos y poéticos. |
| 29 | `f5-espanol-2` | f5 | Español | Conectores: unir ideas al escribir | Usar conectores para que un texto se entienda mejor. |
| 30 | `f5-espanol-3` | f5 | Español | Sujeto y predicado | Separar de quién se habla y qué se dice de él. |
| 31 | `f5-ciencias-1` | f5 | Ciencias | El sistema solar | Conocer los planetas y los movimientos de la Tierra. |
| 32 | `f5-ciencias-2` | f5 | Ciencias | Materia y sus cambios | Distinguir cambios físicos y químicos de la materia. |
| 33 | `f5-historia-1` | f5 | Historia y Geografía | La Revolución Mexicana | Entender por qué empezó la Revolución en 1910. |
| 34 | `f5-historia-2` | f5 | Historia y Geografía | Geografía de México | Ubicar regiones, ríos y características del país. |
| 35 | `f5-ingles-1` | f5 | Inglés | Past simple: yesterday | Contar lo que pasó ayer con verbos en pasado. |
| 36 | `f5-ingles-2` | f5 | Inglés | Comparatives: bigger, faster | Comparar personas y cosas en inglés. |
| 37 | `f6-matematicas-1` | f6 | Matemáticas | Números con signo y ecuaciones | Operar con negativos y despejar la incógnita. |
| 38 | `f6-matematicas-2` | f6 | Matemáticas | Proporcionalidad y regla de tres | Resolver problemas de cantidades que crecen a la par. |
| 39 | `f6-matematicas-3` | f6 | Matemáticas | Teorema de Pitágoras | Calcular el lado que falta en un triángulo rectángulo. |
| 40 | `f6-espanol-1` | f6 | Español | Argumentar y debatir | Defender una opinión con razones y evidencia. |
| 41 | `f6-espanol-2` | f6 | Español | Literatura: cuento y novela | Reconocer estructura, narrador y personajes. |
| 42 | `f6-espanol-3` | f6 | Español | Signos de puntuación | Usar coma, punto y coma y dos puntos correctamente. |
| 43 | `f6-ciencias-1` | f6 | Ciencias | Biología: la célula | Entender la célula como unidad de la vida. |
| 44 | `f6-ciencias-2` | f6 | Ciencias | Física: fuerza y movimiento | Aplicar las ideas de velocidad y las leyes de Newton. |
| 45 | `f6-ciencias-3` | f6 | Ciencias | Química: átomos y tabla periódica | Conocer el átomo y cómo se ordenan los elementos. |
| 46 | `f6-historia-1` | f6 | Historia y Geografía | México en el siglo XX | Ubicar los grandes cambios del México moderno. |
| 47 | `f6-historia-2` | f6 | Historia y Geografía | Geografía: población y migración | Explicar por qué las personas se mueven de lugar. |
| 48 | `f6-ingles-1` | f6 | Inglés | Present perfect | Hablar de experiencias con have/has + participio. |
| 49 | `f6-ingles-2` | f6 | Inglés | Future plans: going to y will | Hablar de planes y predicciones en inglés. |
| 50 | `prepa-matematicas-1` | prepa | Matemáticas | Álgebra: factorización y cuadráticas | Resolver ecuaciones cuadráticas factorizando. |
| 51 | `prepa-matematicas-2` | prepa | Matemáticas | Funciones y gráficas | Interpretar funciones lineales y su pendiente. |
| 52 | `prepa-matematicas-3` | prepa | Matemáticas | Probabilidad y estadística | Calcular probabilidades y leer promedios. |
| 53 | `prepa-espanol-1` | prepa | Español | El ensayo argumentativo | Escribir un ensayo con tesis, argumentos y conclusión. |
| 54 | `prepa-espanol-2` | prepa | Español | Literatura mexicana e hispanoamericana | Ubicar autores y movimientos clave. |
| 55 | `prepa-espanol-3` | prepa | Español | Análisis de textos y medios | Leer críticamente noticias, publicidad y redes. |
| 56 | `prepa-ciencias-1` | prepa | Ciencias | Biología: genética y ADN | Entender herencia, genes y cromosomas. |
| 57 | `prepa-ciencias-2` | prepa | Ciencias | Física: energía y ondas | Relacionar energía, trabajo y tipos de ondas. |
| 58 | `prepa-ciencias-3` | prepa | Ciencias | Química: enlaces y reacciones | Distinguir enlaces iónicos y covalentes y balancear reacciones. |
| 59 | `prepa-historia-1` | prepa | Historia y Geografía | México contemporáneo | Comprender los cambios políticos y sociales recientes. |
| 60 | `prepa-historia-2` | prepa | Historia y Geografía | Sociedad, economía y derechos | Relacionar derechos humanos, Estado y economía. |
| 61 | `prepa-ingles-1` | prepa | Inglés | Conditionals: if I were you | Usar condicionales para situaciones reales e imaginarias. |
| 62 | `prepa-ingles-2` | prepa | Inglés | Academic English: reading strategies | Leer textos académicos en inglés con estrategia. |

## 3. Lecciones (62) — contenido completo

### 1. `f3-matematicas-1` — Sumar hasta el 20

- **Banda:** f3 (Fase 3 (1°–2° primaria))
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Sumar dos números contando y completando la decena.
- **Párrafo 1:** Sumar es juntar cantidades. Si tienes 8 canicas y te dan 5, juntas todo y cuentas: son 13.
- **Párrafo 2:** Un truco rápido: completa el 10. Para 8 + 5, primero 8 + 2 = 10 y luego sumas los 3 que faltan: 13.
- **Ejemplo:** Ejemplo: 9 + 6. El 9 necesita 1 para llegar a 10; quedan 5. 10 + 5 = 15.
- **Video YouTube:** `oexd_Dfic_Q` — «Aprendiendo a sumar. La suma» (Happy Learning Español)
- **Voz:** `assets/voz/f3-matematicas-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuánto es 7 + 8?**
     - 15 ✅ correcta
     - 14
     - 16
     - *Por qué:* 7 + 3 = 10 y quedan 5: 10 + 5 = 15.
  2. **Ana tiene 6 lápices y compra 9 más. ¿Cuántos tiene?**
     - 15 ✅ correcta
     - 13
     - 16
     - *Por qué:* 6 + 9 = 15 lápices.
  3. **¿Cuánto es 10 + 7?**
     - 17 ✅ correcta
     - 16
     - 18
     - *Por qué:* Una decena y 7 unidades forman el 17.

### 2. `f3-matematicas-2` — Restar quitando

- **Banda:** f3 (Fase 3 (1°–2° primaria))
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Restar contando hacia atrás y pensando cuánto falta.
- **Párrafo 1:** Restar es quitar. Si tienes 12 galletas y comes 4, te quedan 8. Puedes contar hacia atrás: 11, 10, 9, 8.
- **Párrafo 2:** También puedes pensar al revés: ¿cuánto le falta al 4 para llegar al 12? Le faltan 8. Esa es la respuesta.
- **Ejemplo:** Ejemplo: 15 − 9. ¿Cuánto le falta al 9 para llegar a 15? 6. Entonces 15 − 9 = 6.
- **Video YouTube:** `t3aZLhgp9DU` — «Resta fácil para niños» (¿Y eso pa' qué sirve?)
- **Voz:** `assets/voz/f3-matematicas-2.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuánto es 13 − 5?**
     - 8 ✅ correcta
     - 7
     - 9
     - *Por qué:* Del 5 al 13 faltan 8.
  2. **Había 18 pájaros y volaron 9. ¿Cuántos quedan?**
     - 9 ✅ correcta
     - 8
     - 10
     - *Por qué:* 18 − 9 = 9 pájaros.
  3. **¿Cuánto es 20 − 6?**
     - 14 ✅ correcta
     - 13
     - 15
     - *Por qué:* 20 − 6 = 14.

### 3. `f3-matematicas-3` — Decenas y unidades

- **Banda:** f3 (Fase 3 (1°–2° primaria))
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Entender que los números se forman con decenas y unidades.
- **Párrafo 1:** Una decena es un grupo de 10. El número 34 tiene 3 decenas y 4 unidades: 30 + 4.
- **Párrafo 2:** El primer número dice cuántas decenas hay y el segundo cuántas unidades sueltas quedan.
- **Ejemplo:** Ejemplo: 47 = 4 decenas + 7 unidades, o sea 40 + 7.
- **Video YouTube:** `vXwLqORIgFM` — «Definición de decena para niños de primaria» (Mundo Primaria)
- **Voz:** `assets/voz/f3-matematicas-3.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuántas decenas tiene el 58?**
     - 5 decenas ✅ correcta
     - 8 decenas
     - 58 decenas
     - *Por qué:* El 5 está en el lugar de las decenas.
  2. **3 decenas y 6 unidades forman el…**
     - 36 ✅ correcta
     - 63
     - 306
     - *Por qué:* 30 + 6 = 36.
  3. **¿Qué número es mayor?**
     - 72 ✅ correcta
     - 27
     - Son iguales
     - *Por qué:* 72 tiene 7 decenas; 27 solo tiene 2.

### 4. `f3-espanol-1` — Vocales y sílabas

- **Banda:** f3 (Fase 3 (1°–2° primaria))
- **Materia:** espanol (Español)
- **Objetivo:** Reconocer las vocales y separar palabras en sílabas.
- **Párrafo 1:** Las vocales son a, e, i, o, u. Todas las palabras tienen al menos una vocal.
- **Párrafo 2:** Las sílabas son los pedacitos de sonido de una palabra: ma-ri-po-sa tiene 4 sílabas. Aplaudir ayuda a contarlas.
- **Ejemplo:** Ejemplo: «elefante» se separa e-le-fan-te: 4 sílabas.
- **Video YouTube:** `EbY38O4bm0I` — «Aprende las sílabas MA ME MI MO MU y PA PE PI PO PU» (El ABCgato)
- **Voz:** `assets/voz/f3-espanol-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuál es una vocal?**
     - e ✅ correcta
     - m
     - p
     - *Por qué:* Las vocales son a, e, i, o, u.
  2. **¿Cuántas sílabas tiene «sol»?**
     - 1 ✅ correcta
     - 2
     - 3
     - *Por qué:* «Sol» suena de un solo golpe: 1 sílaba.
  3. **¿Cómo se separa «casa»?**
     - ca-sa ✅ correcta
     - c-a-s-a
     - cas-a
     - *Por qué:* ca-sa: dos sílabas.

### 5. `f3-espanol-2` — Sustantivos: nombrar el mundo

- **Banda:** f3 (Fase 3 (1°–2° primaria))
- **Materia:** espanol (Español)
- **Objetivo:** Identificar palabras que nombran personas, animales y cosas.
- **Párrafo 1:** Los sustantivos nombran personas (maestra), animales (perro), cosas (mesa) y lugares (parque).
- **Párrafo 2:** Si puedes decir «el» o «la» antes de la palabra, casi seguro es un sustantivo: la luna, el río.
- **Ejemplo:** Ejemplo: en «El gato duerme en la casa», los sustantivos son gato y casa.
- **Video YouTube:** `p0eyWoajuP8` — «El sustantivo y sus clases» (Happy Learning Español)
- **Voz:** `assets/voz/f3-espanol-2.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuál palabra es un sustantivo?**
     - perro ✅ correcta
     - corre
     - rápido
     - *Por qué:* «Perro» nombra un animal.
  2. **En «La niña come pan», ¿cuáles son sustantivos?**
     - niña y pan ✅ correcta
     - come
     - la
     - *Por qué:* Niña nombra una persona y pan una cosa.
  3. **¿Cuál nombra un lugar?**
     - escuela ✅ correcta
     - saltar
     - alegre
     - *Por qué:* «Escuela» es un lugar.

### 6. `f3-espanol-3` — La oración y el punto

- **Banda:** f3 (Fase 3 (1°–2° primaria))
- **Materia:** espanol (Español)
- **Objetivo:** Escribir oraciones completas con mayúscula y punto final.
- **Párrafo 1:** Una oración dice una idea completa: «El perro corre». Empieza con mayúscula y termina con punto.
- **Párrafo 2:** «El perro» solo no es oración completa, porque no dice qué hace el perro.
- **Ejemplo:** Ejemplo: «Mi mamá cocina sopa.» Mayúscula al inicio y punto al final.
- **Video YouTube:** `8G_1x2F5AJs` — «Mayúscula y punto final en la oración» (Repositorio Vídeos SEDUC)
- **Voz:** `assets/voz/f3-espanol-3.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuál es una oración completa?**
     - La luna brilla. ✅ correcta
     - La luna
     - Brilla la
     - *Por qué:* Dice una idea completa y lleva punto.
  2. **¿Con qué letra empieza una oración?**
     - Mayúscula ✅ correcta
     - Minúscula
     - La que sea
     - *Por qué:* Siempre empieza con mayúscula.
  3. **¿Qué signo va al final de una oración?**
     - El punto ✅ correcta
     - La coma
     - Ninguno
     - *Por qué:* El punto marca que la idea terminó.

### 7. `f3-ciencias-1` — Seres vivos y no vivos

- **Banda:** f3 (Fase 3 (1°–2° primaria))
- **Materia:** ciencias (Ciencias)
- **Objetivo:** Distinguir lo que tiene vida de lo que no la tiene.
- **Párrafo 1:** Los seres vivos nacen, crecen, se alimentan, se reproducen y mueren: plantas, animales y personas.
- **Párrafo 2:** Lo no vivo no hace eso: una piedra, el agua o una silla no crecen ni se alimentan.
- **Ejemplo:** Ejemplo: una semilla es un ser vivo porque puede crecer y convertirse en planta.
- **Video YouTube:** `2h4HPvrtE8Y` — «Seres vivos y seres no vivos» (Julieth Murcia Sarria)
- **Voz:** `assets/voz/f3-ciencias-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuál es un ser vivo?**
     - Un árbol ✅ correcta
     - Una piedra
     - Una mesa
     - *Por qué:* El árbol nace, crece y se reproduce.
  2. **¿Qué necesitan las plantas para vivir?**
     - Agua, luz y aire ✅ correcta
     - Solo juguetes
     - Nada
     - *Por qué:* Sin agua y luz, una planta se seca.
  3. **¿Cuál NO es un ser vivo?**
     - El sol ✅ correcta
     - Un pez
     - Una flor
     - *Por qué:* El sol da luz y calor, pero no tiene vida.

### 8. `f3-ciencias-2` — Mi cuerpo y los sentidos

- **Banda:** f3 (Fase 3 (1°–2° primaria))
- **Materia:** ciencias (Ciencias)
- **Objetivo:** Conocer los cinco sentidos y cuidar el cuerpo.
- **Párrafo 1:** Tenemos cinco sentidos: vista, oído, olfato, gusto y tacto. Con ellos conocemos el mundo.
- **Párrafo 2:** Para cuidar el cuerpo: comer frutas y verduras, tomar agua, dormir bien y lavarse las manos.
- **Ejemplo:** Ejemplo: con el olfato hueles el pan; con el gusto sabes si está dulce o salado.
- **Video YouTube:** `aLNWGLJsXvo` — «Partes del cuerpo y los 5 sentidos» (Smile and Learn - Español)
- **Voz:** `assets/voz/f3-ciencias-2.mp3`
- **Preguntas fijas (3):**
  1. **¿Con qué sentido escuchamos?**
     - El oído ✅ correcta
     - La vista
     - El tacto
     - *Por qué:* Escuchamos con los oídos.
  2. **¿Cuántos sentidos tenemos?**
     - 5 ✅ correcta
     - 3
     - 7
     - *Por qué:* Vista, oído, olfato, gusto y tacto.
  3. **¿Qué ayuda a estar sanos?**
     - Dormir bien y comer verduras ✅ correcta
     - No tomar agua
     - Nunca lavarse las manos
     - *Por qué:* Dormir y comer bien cuida el cuerpo.

### 9. `f3-historia-1` — Mi familia y mi comunidad

- **Banda:** f3 (Fase 3 (1°–2° primaria))
- **Materia:** historia (Historia y Geografía)
- **Objetivo:** Reconocer a las personas y lugares de su comunidad.
- **Párrafo 1:** Tu comunidad es el lugar donde vives: tu familia, tus vecinos, tu escuela, el mercado y el parque.
- **Párrafo 2:** Cada persona ayuda en algo: el doctor cura, la maestra enseña y el panadero hace pan.
- **Ejemplo:** Ejemplo: si se descompone una tubería, llamamos al plomero de la comunidad.
- **Video YouTube:** `Gvvor0nILjI` — «Las familias mexicanas, características y diversidad» (TV UNAM)
- **Voz:** `assets/voz/f3-historia-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Quién te enseña en la escuela?**
     - La maestra o el maestro ✅ correcta
     - El panadero
     - El chofer
     - *Por qué:* En la escuela enseña el maestro.
  2. **¿Cuál es un lugar de la comunidad?**
     - El parque ✅ correcta
     - La luna
     - El fondo del mar
     - *Por qué:* El parque es de tu comunidad.
  3. **Si te duele la muela, vas con…**
     - El dentista ✅ correcta
     - El carpintero
     - El bombero
     - *Por qué:* El dentista cuida los dientes.

### 10. `f3-historia-2` — Los símbolos de México

- **Banda:** f3 (Fase 3 (1°–2° primaria))
- **Materia:** historia (Historia y Geografía)
- **Objetivo:** Conocer la bandera, el escudo y el himno nacional.
- **Párrafo 1:** La bandera de México tiene tres colores: verde, blanco y rojo. En el centro lleva el escudo.
- **Párrafo 2:** El escudo muestra un águila sobre un nopal, con una serpiente en el pico. El himno nacional es el canto de México.
- **Ejemplo:** Ejemplo: el 16 de septiembre celebramos la Independencia y vemos banderas por todas partes.
- **Video YouTube:** `fU9kNZCgH0Q` — «Día de la Bandera» (Secretaría de Marina Armada de México)
- **Voz:** `assets/voz/f3-historia-2.mp3`
- **Preguntas fijas (3):**
  1. **¿Qué colores tiene la bandera de México?**
     - Verde, blanco y rojo ✅ correcta
     - Azul, blanco y rojo
     - Verde y amarillo
     - *Por qué:* Verde, blanco y rojo.
  2. **¿Qué animal está en el escudo?**
     - Un águila ✅ correcta
     - Un león
     - Un caballo
     - *Por qué:* Un águila sobre un nopal.
  3. **¿Qué celebramos el 16 de septiembre?**
     - La Independencia de México ✅ correcta
     - El Día del Niño
     - La Navidad
     - *Por qué:* El inicio de la Independencia, en 1810.

### 11. `f3-ingles-1` — Colors and numbers

- **Banda:** f3 (Fase 3 (1°–2° primaria))
- **Materia:** ingles (Inglés)
- **Objetivo:** Decir los colores y contar del 1 al 10 en inglés.
- **Párrafo 1:** Colors: red (rojo), blue (azul), green (verde), yellow (amarillo), orange (naranja) y purple (morado).
- **Párrafo 2:** Numbers: one, two, three, four, five, six, seven, eight, nine, ten.
- **Ejemplo:** Ejemplo: «The sun is yellow» significa «El sol es amarillo».
- **Video YouTube:** `b6MAFjslcQs` — «Canciones bilingües: colores y números en inglés y español» (BabyBeatSongs)
- **Voz:** `assets/voz/f3-ingles-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Cómo se dice «azul» en inglés?**
     - Blue ✅ correcta
     - Red
     - Green
     - *Por qué:* Blue es azul.
  2. **¿Qué número es «five»?**
     - 5 ✅ correcta
     - 3
     - 8
     - *Por qué:* Five es el 5.
  3. **«The apple is red» significa…**
     - La manzana es roja ✅ correcta
     - La manzana es verde
     - La manzana es grande
     - *Por qué:* Red es rojo.

### 12. `f3-ingles-2` — Animals and family

- **Banda:** f3 (Fase 3 (1°–2° primaria))
- **Materia:** ingles (Inglés)
- **Objetivo:** Nombrar animales y miembros de la familia en inglés.
- **Párrafo 1:** Animals: dog (perro), cat (gato), bird (pájaro), fish (pez) y horse (caballo).
- **Párrafo 2:** Family: mother (mamá), father (papá), sister (hermana), brother (hermano) y baby (bebé).
- **Ejemplo:** Ejemplo: «My dog is small» significa «Mi perro es pequeño».
- **Video YouTube:** `sx3jP4F0kRo` — «Los animales en inglés» (Sebibu Kids)
- **Voz:** `assets/voz/f3-ingles-2.mp3`
- **Preguntas fijas (3):**
  1. **¿Cómo se dice «gato» en inglés?**
     - Cat ✅ correcta
     - Dog
     - Bird
     - *Por qué:* Cat es gato.
  2. **«Mother» significa…**
     - Mamá ✅ correcta
     - Hermana
     - Abuela
     - *Por qué:* Mother es mamá.
  3. **¿Cómo se dice «pez» en inglés?**
     - Fish ✅ correcta
     - Horse
     - Cat
     - *Por qué:* Fish es pez.

### 13. `f4-matematicas-1` — Multiplicar es sumar muchas veces

- **Banda:** f4 (Fase 4 (3°–4° primaria))
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Entender la multiplicación como suma repetida.
- **Párrafo 1:** Multiplicar es sumar el mismo número varias veces: 4 × 3 es 4 + 4 + 4 = 12.
- **Párrafo 2:** El orden no cambia el resultado: 4 × 3 y 3 × 4 dan lo mismo, 12.
- **Ejemplo:** Ejemplo: 6 paquetes con 5 galletas cada uno: 6 × 5 = 30 galletas.
- **Video YouTube:** `YFtEaVw5k1A` — «Aprendiendo a multiplicar. La multiplicación» (Happy Learning Español)
- **Voz:** `assets/voz/f4-matematicas-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuánto es 7 × 4?**
     - 28 ✅ correcta
     - 24
     - 32
     - *Por qué:* 7 + 7 + 7 + 7 = 28.
  2. **Hay 8 cajas con 6 colores. ¿Cuántos colores hay?**
     - 48 ✅ correcta
     - 42
     - 56
     - *Por qué:* 8 × 6 = 48.
  3. **¿Cuánto es 9 × 9?**
     - 81 ✅ correcta
     - 72
     - 99
     - *Por qué:* 9 × 9 = 81.

### 14. `f4-matematicas-2` — Fracciones: mitades y cuartos

- **Banda:** f4 (Fase 4 (3°–4° primaria))
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Reconocer fracciones como partes iguales de un entero.
- **Párrafo 1:** Una fracción dice en cuántas partes iguales se divide algo y cuántas tomas: 1/2 es una de dos partes, la mitad.
- **Párrafo 2:** El número de abajo dice en cuántas partes se partió; el de arriba, cuántas agarras. 3/4 son tres de cuatro partes.
- **Ejemplo:** Ejemplo: si partes una pizza en 4 rebanadas iguales y comes 1, comiste 1/4.
- **Video YouTube:** `6yHOKtIcrMM` — «Fracciones: medios y cuartos» (ElShowDelNerd)
- **Voz:** `assets/voz/f4-matematicas-2.mp3`
- **Preguntas fijas (3):**
  1. **En 3/5, ¿en cuántas partes se dividió el entero?**
     - En 5 ✅ correcta
     - En 3
     - En 8
     - *Por qué:* El número de abajo, 5, dice las partes.
  2. **¿Qué fracción es mayor: 1/2 o 1/4?**
     - 1/2 ✅ correcta
     - 1/4
     - Son iguales
     - *Por qué:* La mitad es más grande que un cuarto.
  3. **La mitad de 24 es…**
     - 12 ✅ correcta
     - 10
     - 14
     - *Por qué:* 24 ÷ 2 = 12.

### 15. `f4-matematicas-3` — Medir: metros, litros y kilos

- **Banda:** f4 (Fase 4 (3°–4° primaria))
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Usar las unidades de medida de longitud, capacidad y masa.
- **Párrafo 1:** La longitud se mide en metros (m) y centímetros (cm): 1 metro = 100 centímetros.
- **Párrafo 2:** Los líquidos se miden en litros (L) y el peso en kilogramos (kg): 1 kilo = 1,000 gramos.
- **Ejemplo:** Ejemplo: una botella grande de agua tiene 1 litro; una mochila puede pesar 3 kilos.
- **Video YouTube:** `h5xCiZrmsEY` — «Medidas de longitud y unidades de medida» (AulaFacil)
- **Voz:** `assets/voz/f4-matematicas-3.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuántos centímetros hay en 2 metros?**
     - 200 cm ✅ correcta
     - 20 cm
     - 2,000 cm
     - *Por qué:* 2 × 100 = 200 cm.
  2. **¿Con qué mides la leche de una jarra?**
     - Litros ✅ correcta
     - Kilos
     - Metros
     - *Por qué:* Los líquidos se miden en litros.
  3. **¿Cuántos gramos hay en 1 kilo?**
     - 1,000 g ✅ correcta
     - 100 g
     - 10 g
     - *Por qué:* 1 kg = 1,000 g.

### 16. `f4-espanol-1` — Verbos en acción

- **Banda:** f4 (Fase 4 (3°–4° primaria))
- **Materia:** espanol (Español)
- **Objetivo:** Identificar verbos y usarlos en presente, pasado y futuro.
- **Párrafo 1:** El verbo dice la acción: correr, comer, estudiar. En «María lee un cuento», el verbo es lee.
- **Párrafo 2:** El tiempo cambia: ayer leí (pasado), hoy leo (presente), mañana leeré (futuro).
- **Ejemplo:** Ejemplo: «Los niños juegan» — juegan es el verbo, en presente.
- **Video YouTube:** `xCK3JVp1yRQ` — «Los verbos» (Happy Learning Español)
- **Voz:** `assets/voz/f4-espanol-1.mp3`
- **Preguntas fijas (3):**
  1. **En «El perro ladra fuerte», ¿cuál es el verbo?**
     - Ladra ✅ correcta
     - Perro
     - Fuerte
     - *Por qué:* Ladrar es la acción.
  2. **«Ayer fuimos al parque» está en…**
     - Pasado ✅ correcta
     - Presente
     - Futuro
     - *Por qué:* «Ayer» y «fuimos» indican pasado.
  3. **¿Cuál frase está en futuro?**
     - Mañana estudiaré. ✅ correcta
     - Hoy estudio.
     - Ayer estudié.
     - *Por qué:* «Mañana» y «estudiaré» indican futuro.

### 17. `f4-espanol-2` — Comprender lo que lees

- **Banda:** f4 (Fase 4 (3°–4° primaria))
- **Materia:** espanol (Español)
- **Objetivo:** Encontrar la idea principal de un texto corto.
- **Párrafo 1:** La idea principal es de qué trata el texto en general. Pregúntate: ¿qué me quiere decir el autor?
- **Párrafo 2:** Los detalles dan ejemplos o datos, pero la idea principal es la que une todo el texto.
- **Ejemplo:** Ejemplo: un texto sobre cómo cuidar un perro, qué come y cómo bañarlo trata de «el cuidado de los perros».
- **Video YouTube:** `6d7ASGqdIqA` — «Caperucita Roja: tiempo de leer» (LECTOESCRITURA)
- **Voz:** `assets/voz/f4-espanol-2.mp3`
- **Preguntas fijas (3):**
  1. **Un texto explica cómo nacen, crecen y vuelan las mariposas. Su idea principal es…**
     - La vida de las mariposas ✅ correcta
     - Los colores bonitos
     - Cómo cazar mariposas
     - *Por qué:* Todo el texto habla de su vida.
  2. **¿Para qué sirve el título de un texto?**
     - Da una pista del tema ✅ correcta
     - Solo adorna
     - Es el final
     - *Por qué:* El título anticipa de qué trata.
  3. **Si no entiendes una palabra, lo mejor es…**
     - Buscar su significado o deducirlo del texto ✅ correcta
     - Saltarte todo el texto
     - Cerrar el libro
     - *Por qué:* El contexto y el diccionario ayudan.

### 18. `f4-espanol-3` — Palabras agudas, graves y esdrújulas

- **Banda:** f4 (Fase 4 (3°–4° primaria))
- **Materia:** espanol (Español)
- **Objetivo:** Clasificar palabras según su sílaba tónica.
- **Párrafo 1:** La sílaba tónica es la que suena más fuerte. Si es la última, la palabra es aguda: sofá, camión.
- **Párrafo 2:** Si es la penúltima, es grave: casa, árbol. Si es la antepenúltima, es esdrújula: pájaro, música. Las esdrújulas siempre llevan acento.
- **Ejemplo:** Ejemplo: «teléfono» suena te-LÉ-fo-no: la fuerza está en la antepenúltima, es esdrújula.
- **Video YouTube:** `RNvlvTitFm0` — «Palabras agudas, llanas y esdrújulas» (AulaFacil)
- **Voz:** `assets/voz/f4-espanol-3.mp3`
- **Preguntas fijas (3):**
  1. **«Camión» es una palabra…**
     - Aguda ✅ correcta
     - Grave
     - Esdrújula
     - *Por qué:* La fuerza va en la última sílaba: ca-MIÓN.
  2. **«Árbol» es una palabra…**
     - Grave ✅ correcta
     - Aguda
     - Esdrújula
     - *Por qué:* ÁR-bol: fuerza en la penúltima.
  3. **¿Cuál es esdrújula?**
     - Música ✅ correcta
     - Casa
     - Café
     - *Por qué:* MÚ-si-ca: fuerza en la antepenúltima.

### 19. `f4-ciencias-1` — El ciclo del agua

- **Banda:** f4 (Fase 4 (3°–4° primaria))
- **Materia:** ciencias (Ciencias)
- **Objetivo:** Explicar cómo el agua se evapora, se condensa y llueve.
- **Párrafo 1:** El sol calienta el agua de mares y ríos y se evapora: sube como vapor invisible.
- **Párrafo 2:** Arriba el vapor se enfría y se condensa formando nubes. Cuando las gotas pesan, caen como lluvia y el ciclo vuelve a empezar.
- **Ejemplo:** Ejemplo: el espejo del baño se empaña porque el vapor se condensa en él.
- **Video YouTube:** `QDCohXW6blg` — «El ciclo del agua» (Happy Learning Español)
- **Voz:** `assets/voz/f4-ciencias-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Cómo se llama cuando el agua se vuelve vapor?**
     - Evaporación ✅ correcta
     - Condensación
     - Lluvia
     - *Por qué:* Evaporarse es pasar a vapor.
  2. **Las nubes se forman por…**
     - Condensación del vapor ✅ correcta
     - El viento solamente
     - La lluvia que sube
     - *Por qué:* El vapor se enfría y se condensa.
  3. **¿Qué mueve el ciclo del agua?**
     - El calor del sol ✅ correcta
     - La luna
     - Los ríos
     - *Por qué:* El sol calienta y evapora el agua.

### 20. `f4-ciencias-2` — Ecosistemas y cadenas alimentarias

- **Banda:** f4 (Fase 4 (3°–4° primaria))
- **Materia:** ciencias (Ciencias)
- **Objetivo:** Entender cómo los seres vivos dependen unos de otros.
- **Párrafo 1:** Un ecosistema es un lugar con seres vivos y su ambiente: un bosque, un lago, un desierto.
- **Párrafo 2:** En una cadena alimentaria, las plantas producen su comida, los herbívoros las comen y los carnívoros comen herbívoros.
- **Ejemplo:** Ejemplo: pasto → conejo → zorro. Si falta el pasto, el conejo y el zorro se quedan sin comida.
- **Video YouTube:** `LtDpx5HCG_Y` — «¿Qué es la cadena alimenticia?» (FlexFlix Kids en Español (Aula365))
- **Voz:** `assets/voz/f4-ciencias-2.mp3`
- **Preguntas fijas (3):**
  1. **¿Quién produce su propio alimento?**
     - Las plantas ✅ correcta
     - Los conejos
     - Los zorros
     - *Por qué:* Las plantas hacen fotosíntesis.
  2. **Un animal que solo come plantas es…**
     - Herbívoro ✅ correcta
     - Carnívoro
     - Omnívoro
     - *Por qué:* Herbívoro: come hierbas y plantas.
  3. **¿Qué pasa si desaparecen las abejas?**
     - Muchas plantas no se reproducen ✅ correcta
     - Nada cambia
     - Llueve más
     - *Por qué:* Las abejas polinizan las flores.

### 21. `f4-historia-1` — México prehispánico: mayas y mexicas

- **Banda:** f4 (Fase 4 (3°–4° primaria))
- **Materia:** historia (Historia y Geografía)
- **Objetivo:** Conocer dos grandes culturas del México antiguo.
- **Párrafo 1:** Los mayas vivieron en el sureste: construyeron ciudades como Chichén Itzá y Palenque, y fueron grandes astrónomos y matemáticos.
- **Párrafo 2:** Los mexicas fundaron Tenochtitlan en 1325 sobre el lago de Texcoco, donde hoy está la Ciudad de México.
- **Ejemplo:** Ejemplo: el calendario maya y el cero muestran lo avanzados que eran en matemáticas.
- **Video YouTube:** `Q8EqaYUfrSY` — «El México prehispánico: historia completa» (Curiosity Chronicles)
- **Voz:** `assets/voz/f4-historia-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Dónde estaba Tenochtitlan?**
     - Donde hoy es la Ciudad de México ✅ correcta
     - En la península de Yucatán
     - En el norte del país
     - *Por qué:* Se fundó sobre el lago de Texcoco.
  2. **¿Qué cultura construyó Chichén Itzá?**
     - La maya ✅ correcta
     - La mexica
     - La olmeca
     - *Por qué:* Chichén Itzá es una ciudad maya.
  3. **Los mexicas también son conocidos como…**
     - Aztecas ✅ correcta
     - Mayas
     - Toltecas
     - *Por qué:* Mexicas o aztecas es el mismo pueblo.

### 22. `f4-historia-2` — La Independencia de México

- **Banda:** f4 (Fase 4 (3°–4° primaria))
- **Materia:** historia (Historia y Geografía)
- **Objetivo:** Saber cómo y cuándo México se independizó de España.
- **Párrafo 1:** La Independencia empezó el 16 de septiembre de 1810, cuando Miguel Hidalgo dio el Grito en Dolores.
- **Párrafo 2:** Después de 11 años de lucha, con personajes como José María Morelos y Vicente Guerrero, México logró su independencia en 1821.
- **Ejemplo:** Ejemplo: cada 15 de septiembre por la noche se repite el Grito de Independencia.
- **Video YouTube:** `fUzyUVbUd1E` — «La independencia de México, explicación para niños» (Itzy cuentos)
- **Voz:** `assets/voz/f4-historia-2.mp3`
- **Preguntas fijas (3):**
  1. **¿Quién dio el Grito de Dolores en 1810?**
     - Miguel Hidalgo ✅ correcta
     - Benito Juárez
     - Emiliano Zapata
     - *Por qué:* Miguel Hidalgo, el 16 de septiembre de 1810.
  2. **¿En qué año se consumó la Independencia?**
     - 1821 ✅ correcta
     - 1810
     - 1910
     - *Por qué:* En 1821, tras 11 años de lucha.
  3. **¿De qué país se independizó México?**
     - España ✅ correcta
     - Francia
     - Estados Unidos
     - *Por qué:* México era colonia de España.

### 23. `f4-ingles-1` — My day: rutinas en inglés

- **Banda:** f4 (Fase 4 (3°–4° primaria))
- **Materia:** ingles (Inglés)
- **Objetivo:** Hablar de rutinas diarias con el presente simple.
- **Párrafo 1:** Para rutinas usamos el presente simple: I wake up at 7 (me levanto a las 7), I go to school (voy a la escuela).
- **Párrafo 2:** Con he/she se agrega -s al verbo: She plays soccer (ella juega fútbol).
- **Ejemplo:** Ejemplo: «He reads every night» = «Él lee todas las noches».
- **Video YouTube:** `zaBGVCYjQLA` — «Rutinas diarias en inglés: presente simple» (Servicios Educativos YES EMS)
- **Voz:** `assets/voz/f4-ingles-1.mp3`
- **Preguntas fijas (3):**
  1. **«I go to school» significa…**
     - Voy a la escuela ✅ correcta
     - Fui a la escuela
     - Iré a la escuela
     - *Por qué:* Es una rutina en presente.
  2. **Elige la correcta: «She ___ soccer».**
     - plays ✅ correcta
     - play
     - playing
     - *Por qué:* Con she se agrega -s: plays.
  3. **¿Cómo se dice «me levanto» en inglés?**
     - I wake up ✅ correcta
     - I sleep
     - I eat
     - *Por qué:* Wake up es levantarse/despertar.

### 24. `f4-ingles-2` — Food and likes

- **Banda:** f4 (Fase 4 (3°–4° primaria))
- **Materia:** ingles (Inglés)
- **Objetivo:** Decir qué comida te gusta y cuál no, en inglés.
- **Párrafo 1:** I like pizza (me gusta la pizza). I don't like onions (no me gustan las cebollas).
- **Párrafo 2:** Para preguntar: Do you like apples? (¿Te gustan las manzanas?). Respuestas: Yes, I do / No, I don't.
- **Ejemplo:** Ejemplo: «I like bananas, but I don't like lemons».
- **Video YouTube:** `BMrJBjmhOxE` — «Las comidas que nos gustan en inglés» (Inglés en Familia)
- **Voz:** `assets/voz/f4-ingles-2.mp3`
- **Preguntas fijas (3):**
  1. **«I don't like fish» significa…**
     - No me gusta el pescado ✅ correcta
     - Me gusta el pescado
     - Quiero pescado
     - *Por qué:* Don't like = no me gusta.
  2. **¿Cómo preguntas «¿Te gusta el queso?»**
     - Do you like cheese? ✅ correcta
     - You cheese like?
     - Like you cheese?
     - *Por qué:* Do you like + comida.
  3. **«Apple» es…**
     - Manzana ✅ correcta
     - Pera
     - Uva
     - *Por qué:* Apple es manzana.

### 25. `f5-matematicas-1` — Fracciones y decimales

- **Banda:** f5 (Fase 5 (5°–6° primaria))
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Convertir fracciones en decimales y operar con dinero.
- **Párrafo 1:** Un decimal es otra forma de escribir una fracción: 1/2 = 0.5, 1/4 = 0.25, 3/4 = 0.75.
- **Párrafo 2:** Con dinero lo usas diario: $12.50 son 12 pesos y 50 centavos, o sea 12 y medio pesos.
- **Ejemplo:** Ejemplo: 2.5 + 1.75. Alinea el punto: 2.50 + 1.75 = 4.25.
- **Video YouTube:** `Af0ZhDo-f5A` — «Ordenando expresiones numéricas: fracciones y decimales» (Khan Academy en Español)
- **Voz:** `assets/voz/f5-matematicas-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuánto es 3/4 en decimal?**
     - 0.75 ✅ correcta
     - 0.34
     - 0.43
     - *Por qué:* 3 ÷ 4 = 0.75.
  2. **¿Cuánto es 5.6 + 2.35?**
     - 7.95 ✅ correcta
     - 7.41
     - 8.95
     - *Por qué:* 5.60 + 2.35 = 7.95.
  3. **¿Qué número es mayor?**
     - 0.8 ✅ correcta
     - 0.75
     - 0.08
     - *Por qué:* 0.8 = 0.80, mayor que 0.75.

### 26. `f5-matematicas-2` — Porcentajes en la vida diaria

- **Banda:** f5 (Fase 5 (5°–6° primaria))
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Calcular descuentos y porcentajes sencillos.
- **Párrafo 1:** Un porcentaje es una parte de cada 100: 25% es 25 de cada 100, igual que 1/4.
- **Párrafo 2:** Para sacar el 10% de un número, divide entre 10. El 20% es el doble del 10%.
- **Ejemplo:** Ejemplo: una playera de $200 con 25% de descuento: 25% de 200 = 50, pagas $150.
- **Video YouTube:** `ETvdnLWIFhU` — «Porcentajes súper fácil, para principiantes» (Daniel Carreón)
- **Voz:** `assets/voz/f5-matematicas-2.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuánto es el 10% de 350?**
     - 35 ✅ correcta
     - 3.5
     - 350
     - *Por qué:* 350 ÷ 10 = 35.
  2. **Un juguete de $400 tiene 50% de descuento. ¿Cuánto pagas?**
     - $200 ✅ correcta
     - $350
     - $100
     - *Por qué:* La mitad de 400 es 200.
  3. **¿Cuánto es el 25% de 80?**
     - 20 ✅ correcta
     - 25
     - 40
     - *Por qué:* 25% es un cuarto: 80 ÷ 4 = 20.

### 27. `f5-matematicas-3` — Área y perímetro

- **Banda:** f5 (Fase 5 (5°–6° primaria))
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Medir el contorno y la superficie de rectángulos.
- **Párrafo 1:** El perímetro es la suma de todos los lados, como la cerca alrededor de un terreno.
- **Párrafo 2:** El área es la superficie de adentro. En un rectángulo: área = base × altura, y se mide en unidades cuadradas (cm², m²).
- **Ejemplo:** Ejemplo: un rectángulo de 6 cm × 4 cm: perímetro = 6+4+6+4 = 20 cm; área = 6 × 4 = 24 cm².
- **Video YouTube:** `sbxZkB2XDxA` — «Áreas y perímetros de figuras» (FIESTIKIDS)
- **Voz:** `assets/voz/f5-matematicas-3.mp3`
- **Preguntas fijas (3):**
  1. **Un cuadrado de 5 cm por lado tiene área de…**
     - 25 cm² ✅ correcta
     - 20 cm²
     - 10 cm²
     - *Por qué:* 5 × 5 = 25 cm².
  2. **El perímetro de un rectángulo de 8 m × 3 m es…**
     - 22 m ✅ correcta
     - 24 m
     - 11 m
     - *Por qué:* 8+3+8+3 = 22 m.
  3. **¿En qué unidades se mide el área?**
     - Unidades cuadradas ✅ correcta
     - Metros
     - Litros
     - *Por qué:* cm², m²: unidades cuadradas.

### 28. `f5-espanol-1` — Tipos de texto: cuento, noticia y poema

- **Banda:** f5 (Fase 5 (5°–6° primaria))
- **Materia:** espanol (Español)
- **Objetivo:** Distinguir textos narrativos, informativos y poéticos.
- **Párrafo 1:** El cuento narra una historia inventada con personajes, inicio, desarrollo y final.
- **Párrafo 2:** La noticia informa hechos reales: qué pasó, dónde y cuándo. El poema usa versos, ritmo y rima para expresar sentimientos.
- **Ejemplo:** Ejemplo: «Ayer se inauguró el parque» es noticia; «Había una vez un zorro…» es cuento.
- **Video YouTube:** `a9h05hbxRxo` — «Tipos de textos» (Profesor Benavides)
- **Voz:** `assets/voz/f5-espanol-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Qué texto informa hechos reales?**
     - La noticia ✅ correcta
     - El cuento
     - La fábula
     - *Por qué:* La noticia informa lo que pasó.
  2. **El poema se escribe en…**
     - Versos ✅ correcta
     - Párrafos largos
     - Titulares
     - *Por qué:* Los poemas se forman con versos.
  3. **«Había una vez…» anuncia un…**
     - Cuento ✅ correcta
     - Noticia
     - Receta
     - *Por qué:* Es la fórmula clásica del cuento.

### 29. `f5-espanol-2` — Conectores: unir ideas al escribir

- **Banda:** f5 (Fase 5 (5°–6° primaria))
- **Materia:** espanol (Español)
- **Objetivo:** Usar conectores para que un texto se entienda mejor.
- **Párrafo 1:** Los conectores unen ideas: primero, después, luego y finalmente ordenan los hechos.
- **Párrafo 2:** Otros explican causa y contraste: porque, por eso, sin embargo, aunque. Sin conectores, el texto suena cortado.
- **Ejemplo:** Ejemplo: «Estudié mucho; por eso aprobé el examen». «Por eso» muestra la consecuencia.
- **Video YouTube:** `N4RkNV3mN70` — «La oración simple y compuesta» (Profe Chévere)
- **Voz:** `assets/voz/f5-espanol-2.mp3`
- **Preguntas fijas (3):**
  1. **¿Qué conector muestra causa?**
     - Porque ✅ correcta
     - Después
     - Finalmente
     - *Por qué:* «Porque» explica la razón.
  2. **«Llovía mucho; ___, salimos a jugar».**
     - sin embargo ✅ correcta
     - porque
     - primero
     - *Por qué:* «Sin embargo» marca contraste.
  3. **¿Cuál ordena el final de una historia?**
     - Finalmente ✅ correcta
     - Aunque
     - Porque
     - *Por qué:* «Finalmente» cierra la secuencia.

### 30. `f5-espanol-3` — Sujeto y predicado

- **Banda:** f5 (Fase 5 (5°–6° primaria))
- **Materia:** espanol (Español)
- **Objetivo:** Separar de quién se habla y qué se dice de él.
- **Párrafo 1:** El sujeto es de quién o de qué se habla: «Los alumnos de sexto» en «Los alumnos de sexto ganaron el concurso».
- **Párrafo 2:** El predicado es lo que se dice del sujeto y siempre lleva el verbo: «ganaron el concurso».
- **Ejemplo:** Ejemplo: «Mi abuela cocina tamales». Sujeto: mi abuela. Predicado: cocina tamales.
- **Video YouTube:** `W9vn4PU7e9Y` — «La oración, el sujeto y el predicado» (Happy Learning Español)
- **Voz:** `assets/voz/f5-espanol-3.mp3`
- **Preguntas fijas (3):**
  1. **En «El tren llegó temprano», el sujeto es…**
     - El tren ✅ correcta
     - Llegó temprano
     - Temprano
     - *Por qué:* Se habla del tren.
  2. **El predicado siempre contiene…**
     - El verbo ✅ correcta
     - Un adjetivo
     - Una coma
     - *Por qué:* El verbo es el centro del predicado.
  3. **En «María y Luis estudian juntos», el sujeto es…**
     - María y Luis ✅ correcta
     - Estudian
     - Juntos
     - *Por qué:* Se habla de María y Luis.

### 31. `f5-ciencias-1` — El sistema solar

- **Banda:** f5 (Fase 5 (5°–6° primaria))
- **Materia:** ciencias (Ciencias)
- **Objetivo:** Conocer los planetas y los movimientos de la Tierra.
- **Párrafo 1:** El sistema solar tiene 8 planetas que giran alrededor del Sol. La Tierra es el tercero.
- **Párrafo 2:** La Tierra gira sobre sí misma en 24 horas (día y noche) y alrededor del Sol en un año (las estaciones).
- **Ejemplo:** Ejemplo: Mercurio, Venus, Tierra y Marte son planetas rocosos; Júpiter es el más grande.
- **Video YouTube:** `ZykXgSqet6A` — «El sistema solar» (Happy Learning Español)
- **Voz:** `assets/voz/f5-ciencias-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuál es el planeta más grande?**
     - Júpiter ✅ correcta
     - Saturno
     - La Tierra
     - *Por qué:* Júpiter es el gigante del sistema solar.
  2. **¿Cuánto tarda la Tierra en dar la vuelta al Sol?**
     - Un año ✅ correcta
     - Un mes
     - 24 horas
     - *Por qué:* Un año: 365 días.
  3. **El día y la noche ocurren porque la Tierra…**
     - Gira sobre sí misma ✅ correcta
     - Se aleja del Sol
     - La Luna la tapa
     - *Por qué:* La rotación dura 24 horas.

### 32. `f5-ciencias-2` — Materia y sus cambios

- **Banda:** f5 (Fase 5 (5°–6° primaria))
- **Materia:** ciencias (Ciencias)
- **Objetivo:** Distinguir cambios físicos y químicos de la materia.
- **Párrafo 1:** Todo lo que ocupa un lugar es materia: sólidos, líquidos y gases son sus estados.
- **Párrafo 2:** En un cambio físico la sustancia sigue siendo la misma (el hielo se derrite). En un cambio químico se forma algo nuevo (la madera se quema y queda ceniza).
- **Ejemplo:** Ejemplo: cortar papel es cambio físico; cocinar un huevo es cambio químico.
- **Video YouTube:** `huVPSc9X61E` — «Los estados de la materia y sus cambios» (Happy Learning Español)
- **Voz:** `assets/voz/f5-ciencias-2.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuál es un cambio químico?**
     - Quemar madera ✅ correcta
     - Derretir hielo
     - Cortar papel
     - *Por qué:* Al quemarse se forma ceniza, algo nuevo.
  2. **El vapor de agua es materia en estado…**
     - Gaseoso ✅ correcta
     - Sólido
     - Líquido
     - *Por qué:* El vapor es un gas.
  3. **Cuando el agua se congela ocurre un cambio…**
     - Físico ✅ correcta
     - Químico
     - Ninguno
     - *Por qué:* Sigue siendo agua, solo sólida.

### 33. `f5-historia-1` — La Revolución Mexicana

- **Banda:** f5 (Fase 5 (5°–6° primaria))
- **Materia:** historia (Historia y Geografía)
- **Objetivo:** Entender por qué empezó la Revolución en 1910.
- **Párrafo 1:** Durante el gobierno de Porfirio Díaz hubo progreso, pero también mucha pobreza e injusticia en el campo.
- **Párrafo 2:** En 1910 Francisco I. Madero llamó a levantarse. Emiliano Zapata defendió la tierra de los campesinos y Francisco Villa peleó en el norte.
- **Ejemplo:** Ejemplo: el lema de Zapata, «La tierra es de quien la trabaja», resume la lucha campesina.
- **Video YouTube:** `LNVz68AhMIY` — «La Revolución Mexicana» (Miss-Cuentos)
- **Voz:** `assets/voz/f5-historia-1.mp3`
- **Preguntas fijas (3):**
  1. **¿En qué año empezó la Revolución Mexicana?**
     - 1910 ✅ correcta
     - 1810
     - 1821
     - *Por qué:* El 20 de noviembre de 1910.
  2. **¿Quién defendió la tierra de los campesinos del sur?**
     - Emiliano Zapata ✅ correcta
     - Porfirio Díaz
     - Miguel Hidalgo
     - *Por qué:* Zapata, en Morelos.
  3. **¿Contra el gobierno de quién se levantaron?**
     - Porfirio Díaz ✅ correcta
     - Benito Juárez
     - Lázaro Cárdenas
     - *Por qué:* Díaz llevaba más de 30 años en el poder.

### 34. `f5-historia-2` — Geografía de México

- **Banda:** f5 (Fase 5 (5°–6° primaria))
- **Materia:** historia (Historia y Geografía)
- **Objetivo:** Ubicar regiones, ríos y características del país.
- **Párrafo 1:** México tiene 32 entidades federativas. Al norte hay desiertos, en el centro montañas y volcanes, y al sur selvas.
- **Párrafo 2:** Los ríos más importantes son el Bravo, el Lerma y el Usumacinta. México está entre el océano Pacífico y el golfo de México.
- **Ejemplo:** Ejemplo: la península de Yucatán está al sureste; Baja California, al noroeste.
- **Video YouTube:** `F-jIRJ2FYYI` — «En busca de México: geografía» (Los Textos De la Escuela)
- **Voz:** `assets/voz/f5-historia-2.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuántas entidades federativas tiene México?**
     - 32 ✅ correcta
     - 31
     - 30
     - *Por qué:* 31 estados y la Ciudad de México.
  2. **¿Qué península está al sureste?**
     - Yucatán ✅ correcta
     - Baja California
     - Ninguna
     - *Por qué:* Yucatán, entre el golfo y el Caribe.
  3. **¿Qué océano baña la costa oeste de México?**
     - El Pacífico ✅ correcta
     - El Atlántico
     - El Índico
     - *Por qué:* El océano Pacífico.

### 35. `f5-ingles-1` — Past simple: yesterday

- **Banda:** f5 (Fase 5 (5°–6° primaria))
- **Materia:** ingles (Inglés)
- **Objetivo:** Contar lo que pasó ayer con verbos en pasado.
- **Párrafo 1:** Para hablar del pasado agregamos -ed a muchos verbos: play → played, watch → watched.
- **Párrafo 2:** Algunos cambian por completo: go → went, eat → ate, see → saw. Palabras clave: yesterday, last night.
- **Ejemplo:** Ejemplo: «Yesterday I played soccer» = «Ayer jugué fútbol».
- **Video YouTube:** `VLj-Dbz-CWk` — «Past simple vs past continuous» (Clases de inglés en español)
- **Voz:** `assets/voz/f5-ingles-1.mp3`
- **Preguntas fijas (3):**
  1. **El pasado de «go» es…**
     - Went ✅ correcta
     - Goed
     - Going
     - *Por qué:* Go es irregular: went.
  2. **«She watched TV last night» significa…**
     - Ella vio TV anoche ✅ correcta
     - Ella ve TV
     - Ella verá TV
     - *Por qué:* Watched + last night = pasado.
  3. **El pasado de «play» es…**
     - Played ✅ correcta
     - Plays
     - Playing
     - *Por qué:* Play + ed = played.

### 36. `f5-ingles-2` — Comparatives: bigger, faster

- **Banda:** f5 (Fase 5 (5°–6° primaria))
- **Materia:** ingles (Inglés)
- **Objetivo:** Comparar personas y cosas en inglés.
- **Párrafo 1:** Para comparar agregamos -er y usamos than: taller than (más alto que), faster than (más rápido que).
- **Párrafo 2:** Con palabras largas usamos more: more interesting. Y ojo con los irregulares: good → better.
- **Ejemplo:** Ejemplo: «An elephant is bigger than a dog».
- **Video YouTube:** `_bigpexl1vI` — «Comparativos y superlativos» (Inglés con Richard)
- **Voz:** `assets/voz/f5-ingles-2.mp3`
- **Preguntas fijas (3):**
  1. **«Bigger than» significa…**
     - Más grande que ✅ correcta
     - Muy grande
     - Tan grande como
     - *Por qué:* -er + than compara.
  2. **El comparativo de «fast» es…**
     - Faster ✅ correcta
     - Fastest
     - More fast
     - *Por qué:* Fast + er = faster.
  3. **El comparativo de «good» es…**
     - Better ✅ correcta
     - Gooder
     - Best
     - *Por qué:* Good → better (irregular).

### 37. `f6-matematicas-1` — Números con signo y ecuaciones

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Operar con negativos y despejar la incógnita.
- **Párrafo 1:** Los números negativos están a la izquierda del cero: deber $5 es −5. Sumar un negativo es restar: 8 + (−3) = 5.
- **Párrafo 2:** En una ecuación, la x es un número escondido. Para despejarla, haz la operación contraria en ambos lados: x + 7 = 15 → x = 15 − 7 = 8.
- **Ejemplo:** Ejemplo: 3x = 21. Divide entre 3 en ambos lados: x = 7.
- **Video YouTube:** `9rbriUzAyJo` — «Ecuaciones de primer grado» (El Profe Luis)
- **Voz:** `assets/voz/f6-matematicas-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuánto es −4 + 9?**
     - 5 ✅ correcta
     - −5
     - 13
     - *Por qué:* Del −4 avanzas 9: llegas al 5.
  2. **Si x − 6 = 10, ¿cuánto vale x?**
     - 16 ✅ correcta
     - 4
     - −4
     - *Por qué:* x = 10 + 6 = 16.
  3. **¿Cuánto es (−3) × (−5)?**
     - 15 ✅ correcta
     - −15
     - −8
     - *Por qué:* Negativo por negativo da positivo.

### 38. `f6-matematicas-2` — Proporcionalidad y regla de tres

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Resolver problemas de cantidades que crecen a la par.
- **Párrafo 1:** Dos cantidades son proporcionales si al duplicar una, la otra también se duplica: 2 kg cuestan $60, 4 kg cuestan $120.
- **Párrafo 2:** La regla de tres: multiplica cruzado y divide. Si 3 cuadernos cuestan $45, uno cuesta $15 y 7 cuestan $105.
- **Ejemplo:** Ejemplo: un coche recorre 180 km en 3 horas. En 5 horas, a la misma velocidad: 180 ÷ 3 × 5 = 300 km.
- **Video YouTube:** `uQO_oBKqypQ` — «Regla de tres simple directa» (Matemáticas profe Alex)
- **Voz:** `assets/voz/f6-matematicas-2.mp3`
- **Preguntas fijas (3):**
  1. **5 lápices cuestan $30. ¿Cuánto cuestan 8?**
     - $48 ✅ correcta
     - $40
     - $56
     - *Por qué:* Cada uno $6; 8 × 6 = $48.
  2. **Si 4 obreros hacen un muro en 6 días, el trabajo total es de…**
     - 24 días-obrero ✅ correcta
     - 10 días
     - 2 días
     - *Por qué:* 4 × 6 = 24 jornadas de trabajo.
  3. **¿Cuál pareja es proporcional a 2/3?**
     - 4/6 ✅ correcta
     - 3/4
     - 2/6
     - *Por qué:* 4/6 se simplifica a 2/3.

### 39. `f6-matematicas-3` — Teorema de Pitágoras

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Calcular el lado que falta en un triángulo rectángulo.
- **Párrafo 1:** En un triángulo rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos: a² + b² = c².
- **Párrafo 2:** La hipotenusa es el lado más largo, frente al ángulo de 90°.
- **Ejemplo:** Ejemplo: catetos de 3 y 4: c² = 9 + 16 = 25, entonces c = 5.
- **Video YouTube:** `eTEBvBIz8Ok` — «Teorema de Pitágoras súper fácil» (Daniel Carreón)
- **Voz:** `assets/voz/f6-matematicas-3.mp3`
- **Preguntas fijas (3):**
  1. **Catetos de 6 y 8: la hipotenusa mide…**
     - 10 ✅ correcta
     - 14
     - 9
     - *Por qué:* 36 + 64 = 100; √100 = 10.
  2. **¿Cómo se llama el lado más largo?**
     - Hipotenusa ✅ correcta
     - Cateto
     - Base
     - *Por qué:* La hipotenusa, frente al ángulo recto.
  3. **Hipotenusa 13 y un cateto 5: el otro cateto es…**
     - 12 ✅ correcta
     - 8
     - 18
     - *Por qué:* 169 − 25 = 144; √144 = 12.

### 40. `f6-espanol-1` — Argumentar y debatir

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** espanol (Español)
- **Objetivo:** Defender una opinión con razones y evidencia.
- **Párrafo 1:** Argumentar no es solo opinar: es dar razones. «La lectura debe ser diaria porque mejora el vocabulario, como muestran varios estudios».
- **Párrafo 2:** Un buen argumento tiene tesis (tu postura), argumentos (tus razones) y conclusión. También responde a quien piensa distinto.
- **Ejemplo:** Ejemplo: tesis: «La escuela debería empezar más tarde». Argumento: los adolescentes necesitan dormir más para aprender.
- **Video YouTube:** `y6ZhdPeJUM8` — «Técnicas para argumentar» (acervo - aprende_mx)
- **Voz:** `assets/voz/f6-espanol-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Qué es la tesis en un texto argumentativo?**
     - La postura que se defiende ✅ correcta
     - El título
     - Un ejemplo
     - *Por qué:* La tesis es tu postura central.
  2. **¿Cuál frase argumenta mejor?**
     - «Conviene reciclar porque se ahorran recursos» ✅ correcta
     - «Reciclar es bonito»
     - «Todos reciclan»
     - *Por qué:* Da una razón verificable.
  3. **En un debate, escuchar al otro sirve para…**
     - Responder a sus argumentos ✅ correcta
     - Gritar más fuerte
     - Ignorarlo
     - *Por qué:* Refutar con respeto fortalece tu postura.

### 41. `f6-espanol-2` — Literatura: cuento y novela

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** espanol (Español)
- **Objetivo:** Reconocer estructura, narrador y personajes.
- **Párrafo 1:** El cuento es breve y gira en torno a un solo conflicto. La novela es larga, con varias historias y personajes que cambian.
- **Párrafo 2:** El narrador puede ser protagonista (cuenta su historia en primera persona) u omnisciente (sabe todo de todos).
- **Ejemplo:** Ejemplo: «Yo desperté sobresaltado» — narrador protagonista. «Él pensó que nadie lo veía» — omnisciente.
- **Video YouTube:** `um77p7KMkDI` — «El género narrativo: cuento y novela» (Miss Sherley)
- **Voz:** `assets/voz/f6-espanol-2.mp3`
- **Preguntas fijas (3):**
  1. **La diferencia principal entre cuento y novela es…**
     - La extensión y complejidad ✅ correcta
     - El idioma
     - El autor
     - *Por qué:* La novela es más larga y compleja.
  2. **Un narrador omnisciente…**
     - Sabe lo que piensan los personajes ✅ correcta
     - Solo cuenta lo que ve
     - Es el protagonista
     - *Por qué:* Omnisciente: lo sabe todo.
  3. **El clímax de una historia es…**
     - El momento de mayor tensión ✅ correcta
     - El inicio
     - La presentación
     - *Por qué:* Ahí se decide el conflicto.

### 42. `f6-espanol-3` — Signos de puntuación

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** espanol (Español)
- **Objetivo:** Usar coma, punto y coma y dos puntos correctamente.
- **Párrafo 1:** La coma separa elementos de una lista y aclaraciones: «Compré pan, leche, huevos y fruta».
- **Párrafo 2:** Los dos puntos anuncian una explicación o lista. El punto y coma separa ideas relacionadas pero completas.
- **Ejemplo:** Ejemplo: «Trae lo siguiente: cuaderno, lápiz y regla».
- **Video YouTube:** `RW9cRKSU27U` — «Los signos de puntuación: definición, tipos y usos» (Estudiando con Jackeline)
- **Voz:** `assets/voz/f6-espanol-3.mp3`
- **Preguntas fijas (3):**
  1. **¿Qué signo anuncia una lista?**
     - Los dos puntos ✅ correcta
     - La coma
     - El punto final
     - *Por qué:* Dos puntos: y luego la lista.
  2. **Elige la oración bien puntuada:**
     - «Ana, Luis y Pedro llegaron.» ✅ correcta
     - «Ana Luis, y Pedro llegaron.»
     - «Ana, Luis y, Pedro llegaron.»
     - *Por qué:* La coma separa los nombres.
  3. **La coma NO debe separar…**
     - El sujeto del verbo ✅ correcta
     - Elementos de una lista
     - Una aclaración
     - *Por qué:* «Los alumnos, llegaron» es incorrecto.

### 43. `f6-ciencias-1` — Biología: la célula

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** ciencias (Ciencias)
- **Objetivo:** Entender la célula como unidad de la vida.
- **Párrafo 1:** Todos los seres vivos están formados por células. La célula tiene membrana, citoplasma y núcleo, donde está el ADN.
- **Párrafo 2:** Las células vegetales además tienen pared celular y cloroplastos, donde hacen la fotosíntesis.
- **Ejemplo:** Ejemplo: una bacteria es una sola célula; tu cuerpo tiene billones.
- **Video YouTube:** `d3E7TI-MGkk` — «Biología: ¡Vamos a comer células!» (@prende_mx (SEP))
- **Voz:** `assets/voz/f6-ciencias-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Dónde está el ADN de la célula?**
     - En el núcleo ✅ correcta
     - En la membrana
     - En el citoplasma
     - *Por qué:* El núcleo guarda la información genética.
  2. **¿Qué estructura hace la fotosíntesis?**
     - El cloroplasto ✅ correcta
     - La mitocondria
     - El núcleo
     - *Por qué:* Los cloroplastos captan la luz.
  3. **La mitocondria se encarga de…**
     - Producir energía ✅ correcta
     - Guardar ADN
     - Dar color
     - *Por qué:* Es la «central de energía» celular.

### 44. `f6-ciencias-2` — Física: fuerza y movimiento

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** ciencias (Ciencias)
- **Objetivo:** Aplicar las ideas de velocidad y las leyes de Newton.
- **Párrafo 1:** La velocidad es distancia entre tiempo: recorrer 100 km en 2 horas es ir a 50 km/h.
- **Párrafo 2:** Newton: un objeto quieto sigue quieto y uno en movimiento sigue moviéndose, a menos que una fuerza lo cambie. Fuerza = masa × aceleración.
- **Ejemplo:** Ejemplo: al frenar de golpe, tu cuerpo se va hacia adelante por inercia: por eso usamos cinturón.
- **Video YouTube:** `hwgMK_3nBiQ` — «Las fuerzas y el movimiento» (acervo - aprende_mx)
- **Voz:** `assets/voz/f6-ciencias-2.mp3`
- **Preguntas fijas (3):**
  1. **Un ciclista recorre 30 km en 2 horas. Su velocidad es…**
     - 15 km/h ✅ correcta
     - 60 km/h
     - 32 km/h
     - *Por qué:* 30 ÷ 2 = 15 km/h.
  2. **La inercia explica que…**
     - El cuerpo sigue moviéndose al frenar ✅ correcta
     - Todo cae al suelo
     - El agua hierve
     - *Por qué:* El movimiento tiende a continuar.
  3. **Si empujas dos cajas, se acelera más la de…**
     - Menor masa ✅ correcta
     - Mayor masa
     - Igual siempre
     - *Por qué:* Con la misma fuerza, menos masa = más aceleración.

### 45. `f6-ciencias-3` — Química: átomos y tabla periódica

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** ciencias (Ciencias)
- **Objetivo:** Conocer el átomo y cómo se ordenan los elementos.
- **Párrafo 1:** El átomo tiene un núcleo con protones y neutrones, y electrones girando alrededor.
- **Párrafo 2:** La tabla periódica ordena los elementos por su número atómico. El hidrógeno es el 1; el oxígeno, el 8; el oro es Au.
- **Ejemplo:** Ejemplo: el agua, H₂O, tiene 2 átomos de hidrógeno y 1 de oxígeno.
- **Video YouTube:** `sBABD9Jefts` — «Regularidades en la tabla periódica» (Aprende Ciencias en Casa)
- **Voz:** `assets/voz/f6-ciencias-3.mp3`
- **Preguntas fijas (3):**
  1. **¿Qué partícula tiene carga positiva?**
     - El protón ✅ correcta
     - El electrón
     - El neutrón
     - *Por qué:* Protón: positivo. Electrón: negativo.
  2. **El símbolo del oxígeno es…**
     - O ✅ correcta
     - Ox
     - Og
     - *Por qué:* O de oxígeno.
  3. **En H₂O hay…**
     - 2 hidrógenos y 1 oxígeno ✅ correcta
     - 1 hidrógeno y 2 oxígenos
     - 2 oxígenos
     - *Por qué:* El 2 acompaña a la H.

### 46. `f6-historia-1` — México en el siglo XX

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** historia (Historia y Geografía)
- **Objetivo:** Ubicar los grandes cambios del México moderno.
- **Párrafo 1:** Tras la Revolución, México creó instituciones: la Constitución de 1917, el IMSS, la UNAM autónoma y la expropiación petrolera de 1938 con Lázaro Cárdenas.
- **Párrafo 2:** En 1968 el movimiento estudiantil exigió democracia; en 2000, por primera vez en décadas, ganó la oposición la presidencia.
- **Ejemplo:** Ejemplo: la Constitución de 1917 sigue vigente y garantiza educación gratuita y derechos laborales.
- **Video YouTube:** `TsnwNXVy4VA` — «El último tramo, 1929-2000: México en el siglo XX» (El Colegio de México)
- **Voz:** `assets/voz/f6-historia-1.mp3`
- **Preguntas fijas (3):**
  1. **¿En qué año se promulgó la Constitución vigente?**
     - 1917 ✅ correcta
     - 1821
     - 1910
     - *Por qué:* El 5 de febrero de 1917.
  2. **¿Quién expropió el petróleo en 1938?**
     - Lázaro Cárdenas ✅ correcta
     - Porfirio Díaz
     - Benito Juárez
     - *Por qué:* Cárdenas, el 18 de marzo de 1938.
  3. **El movimiento estudiantil más recordado fue en…**
     - 1968 ✅ correcta
     - 1910
     - 2000
     - *Por qué:* 1968, año de los Juegos Olímpicos en México.

### 47. `f6-historia-2` — Geografía: población y migración

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** historia (Historia y Geografía)
- **Objetivo:** Explicar por qué las personas se mueven de lugar.
- **Párrafo 1:** La gente migra por trabajo, estudio, seguridad o para reunirse con su familia. Quien sale de su país es emigrante; quien llega, inmigrante.
- **Párrafo 2:** Las ciudades crecen cuando llega más gente de la que nace ahí. Eso exige más agua, transporte y vivienda.
- **Ejemplo:** Ejemplo: muchas familias se mudan del campo a la ciudad buscando empleo y escuelas.
- **Video YouTube:** `lELd8B3gACo` — «Flujos migratorios internacionales» (acervo - aprende_mx)
- **Voz:** `assets/voz/f6-historia-2.mp3`
- **Preguntas fijas (3):**
  1. **Una persona que llega a vivir a otro país es…**
     - Inmigrante ✅ correcta
     - Turista
     - Emigrante de ese país
     - *Por qué:* Inmigrante: entra a un país nuevo.
  2. **Una causa frecuente de migración es…**
     - Buscar trabajo ✅ correcta
     - El clima perfecto
     - La televisión
     - *Por qué:* El empleo es la causa principal.
  3. **¿Qué necesita una ciudad que crece rápido?**
     - Más agua, transporte y vivienda ✅ correcta
     - Menos servicios
     - Nada
     - *Por qué:* Más gente exige más servicios.

### 48. `f6-ingles-1` — Present perfect

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** ingles (Inglés)
- **Objetivo:** Hablar de experiencias con have/has + participio.
- **Párrafo 1:** El present perfect une pasado y presente: I have visited Oaxaca (he visitado Oaxaca, alguna vez en mi vida).
- **Párrafo 2:** Se forma con have/has + participio: have eaten, has seen. Palabras clave: ever, never, already, yet.
- **Ejemplo:** Ejemplo: «Have you ever tried mole?» = «¿Alguna vez has probado el mole?»
- **Video YouTube:** `zJt_BqfwU34` — «Presente perfecto / Present perfect» (Soy Miguel Idiomas)
- **Voz:** `assets/voz/f6-ingles-1.mp3`
- **Preguntas fijas (3):**
  1. **Elige la correcta: «She ___ finished her homework».**
     - has ✅ correcta
     - have
     - is
     - *Por qué:* Con she va has.
  2. **«I have never flown» significa…**
     - Nunca he volado ✅ correcta
     - No vuelo hoy
     - Volaré mañana
     - *Por qué:* Never = nunca, experiencia.
  3. **El participio de «eat» es…**
     - Eaten ✅ correcta
     - Ate
     - Eats
     - *Por qué:* Eat – ate – eaten.

### 49. `f6-ingles-2` — Future plans: going to y will

- **Banda:** f6 (Fase 6 (secundaria))
- **Materia:** ingles (Inglés)
- **Objetivo:** Hablar de planes y predicciones en inglés.
- **Párrafo 1:** Para planes ya decididos usamos going to: I'm going to study medicine (voy a estudiar medicina).
- **Párrafo 2:** Para decisiones del momento y predicciones usamos will: I think it will rain (creo que lloverá).
- **Ejemplo:** Ejemplo: «We are going to travel in July» — ya es un plan.
- **Video YouTube:** `mxpZCs2rnkE` — «Futuro con going to y will» (Inglés con Sara)
- **Voz:** `assets/voz/f6-ingles-2.mp3`
- **Preguntas fijas (3):**
  1. **«I'm going to visit my grandma» expresa…**
     - Un plan decidido ✅ correcta
     - Una rutina
     - Algo pasado
     - *Por qué:* Going to: plan ya pensado.
  2. **Elige: «Watch out! You ___ fall!»**
     - will ✅ correcta
     - going
     - are
     - *Por qué:* Predicción inmediata: will.
  3. **«Will» también sirve para…**
     - Ofrecer ayuda: I'll help you ✅ correcta
     - Hablar del pasado
     - Dar órdenes
     - *Por qué:* I'll help you = te ayudo.

### 50. `prepa-matematicas-1` — Álgebra: factorización y cuadráticas

- **Banda:** prepa (Preparatoria)
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Resolver ecuaciones cuadráticas factorizando.
- **Párrafo 1:** Factorizar es escribir una expresión como producto: x² + 5x + 6 = (x + 2)(x + 3), porque 2 y 3 suman 5 y multiplican 6.
- **Párrafo 2:** Si (x + 2)(x + 3) = 0, entonces x = −2 o x = −3: un producto es cero solo si un factor es cero.
- **Ejemplo:** Ejemplo: x² − 9 es diferencia de cuadrados: (x − 3)(x + 3).
- **Video YouTube:** `LNw51bNAJIw` — «Para qué sirve la factorización» (Matemáticas profe Alex)
- **Voz:** `assets/voz/prepa-matematicas-1.mp3`
- **Preguntas fijas (3):**
  1. **Factoriza x² + 7x + 12:**
     - (x + 3)(x + 4) ✅ correcta
     - (x + 2)(x + 6)
     - (x + 1)(x + 12)
     - *Por qué:* 3 + 4 = 7 y 3 × 4 = 12.
  2. **Las soluciones de x² − 16 = 0 son…**
     - x = 4 y x = −4 ✅ correcta
     - Solo x = 4
     - x = 16
     - *Por qué:* Ambos, 4 y −4, al cuadrado dan 16.
  3. **¿Cuánto es (x + 5)²?**
     - x² + 10x + 25 ✅ correcta
     - x² + 25
     - x² + 5x + 25
     - *Por qué:* Binomio al cuadrado: x² + 2·5x + 25.

### 51. `prepa-matematicas-2` — Funciones y gráficas

- **Banda:** prepa (Preparatoria)
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Interpretar funciones lineales y su pendiente.
- **Párrafo 1:** Una función asigna a cada x un solo valor y. En f(x) = 2x + 1, si x = 3, f(3) = 7.
- **Párrafo 2:** En y = mx + b, m es la pendiente (cuánto sube por cada paso en x) y b es donde cruza el eje y.
- **Ejemplo:** Ejemplo: un taxi cobra $15 de base y $8 por km: costo = 8x + 15. Para 10 km: $95.
- **Video YouTube:** `Ll7xfe3HoZE` — «Qué es función: concepto de función» (Matemáticas profe Alex)
- **Voz:** `assets/voz/prepa-matematicas-2.mp3`
- **Preguntas fijas (3):**
  1. **Si f(x) = 3x − 2, ¿cuánto es f(4)?**
     - 10 ✅ correcta
     - 12
     - 14
     - *Por qué:* 3(4) − 2 = 10.
  2. **En y = −2x + 5, la pendiente es…**
     - −2 ✅ correcta
     - 5
     - 2
     - *Por qué:* m = −2: la recta baja.
  3. **¿Dónde cruza el eje y la recta y = 4x + 3?**
     - En y = 3 ✅ correcta
     - En y = 4
     - En x = 3
     - *Por qué:* Cuando x = 0, y = 3.

### 52. `prepa-matematicas-3` — Probabilidad y estadística

- **Banda:** prepa (Preparatoria)
- **Materia:** matematicas (Matemáticas)
- **Objetivo:** Calcular probabilidades y leer promedios.
- **Párrafo 1:** La probabilidad de un evento es casos favorables entre casos totales: sacar un 6 en un dado es 1/6.
- **Párrafo 2:** La media o promedio suma todos los datos y divide entre cuántos son. La mediana es el valor de en medio.
- **Ejemplo:** Ejemplo: notas 8, 9, 7, 10: promedio = 34 ÷ 4 = 8.5.
- **Video YouTube:** `1Dvh2QpL2pw` — «Probabilidad fácil desde cero» (Angel Cuesta)
- **Voz:** `assets/voz/prepa-matematicas-3.mp3`
- **Preguntas fijas (3):**
  1. **En una bolsa hay 3 canicas rojas y 7 azules. P(roja) =**
     - 3/10 ✅ correcta
     - 3/7
     - 7/10
     - *Por qué:* 3 favorables de 10 totales.
  2. **El promedio de 5, 7 y 9 es…**
     - 7 ✅ correcta
     - 8
     - 6
     - *Por qué:* (5+7+9) ÷ 3 = 7.
  3. **La mediana de 2, 5, 9, 11, 14 es…**
     - 9 ✅ correcta
     - 8.2
     - 11
     - *Por qué:* Es el valor central: 9.

### 53. `prepa-espanol-1` — El ensayo argumentativo

- **Banda:** prepa (Preparatoria)
- **Materia:** espanol (Español)
- **Objetivo:** Escribir un ensayo con tesis, argumentos y conclusión.
- **Párrafo 1:** Un ensayo defiende una tesis con argumentos ordenados, evidencia y respuesta a objeciones.
- **Párrafo 2:** Estructura: introducción (tema y tesis), desarrollo (un argumento por párrafo) y conclusión (cierre que no repite, concluye).
- **Ejemplo:** Ejemplo: tesis: «La lectura digital no sustituye al libro impreso». Cada párrafo desarrolla una razón distinta.
- **Video YouTube:** `I5tgdTkhSVQ` — «Cómo hacer un ensayo argumentativo» (RedactorIA)
- **Voz:** `assets/voz/prepa-espanol-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Qué va en la introducción de un ensayo?**
     - El tema y la tesis ✅ correcta
     - La bibliografía
     - Todos los argumentos
     - *Por qué:* Presenta el tema y tu postura.
  2. **Un buen argumento se apoya en…**
     - Evidencia y ejemplos ✅ correcta
     - Solo opiniones
     - Frases largas
     - *Por qué:* Datos y ejemplos convencen.
  3. **La conclusión debe…**
     - Cerrar y reforzar la tesis ✅ correcta
     - Presentar ideas nuevas
     - Repetir la introducción palabra por palabra
     - *Por qué:* Concluye, no introduce temas nuevos.

### 54. `prepa-espanol-2` — Literatura mexicana e hispanoamericana

- **Banda:** prepa (Preparatoria)
- **Materia:** espanol (Español)
- **Objetivo:** Ubicar autores y movimientos clave.
- **Párrafo 1:** Sor Juana Inés de la Cruz, en el siglo XVII, defendió el derecho de las mujeres a estudiar en su «Respuesta a Sor Filotea».
- **Párrafo 2:** En el siglo XX, el boom latinoamericano llevó al mundo a García Márquez (realismo mágico), Cortázar y Juan Rulfo con «Pedro Páramo».
- **Ejemplo:** Ejemplo: en «Cien años de soledad», lo mágico se cuenta como si fuera normal: eso es realismo mágico.
- **Video YouTube:** `k1tlxiLWUAI` — «Pedro Páramo y el realismo mágico» (La Página 50)
- **Voz:** `assets/voz/prepa-espanol-2.mp3`
- **Preguntas fijas (3):**
  1. **¿Quién escribió «Pedro Páramo»?**
     - Juan Rulfo ✅ correcta
     - Gabriel García Márquez
     - Octavio Paz
     - *Por qué:* Rulfo, en 1955.
  2. **El realismo mágico consiste en…**
     - Contar lo extraordinario como cotidiano ✅ correcta
     - Escribir solo fantasía
     - Usar mucha rima
     - *Por qué:* Lo mágico convive con lo real.
  3. **Sor Juana defendió principalmente…**
     - La educación de las mujeres ✅ correcta
     - La independencia
     - El voto masculino
     - *Por qué:* Su derecho a estudiar y escribir.

### 55. `prepa-espanol-3` — Análisis de textos y medios

- **Banda:** prepa (Preparatoria)
- **Materia:** espanol (Español)
- **Objetivo:** Leer críticamente noticias, publicidad y redes.
- **Párrafo 1:** Todo texto tiene un propósito: informar, persuadir o entretener. Pregunta quién lo escribió, para quién y qué quiere lograr.
- **Párrafo 2:** En noticias, separa hechos de opiniones y contrasta con otra fuente antes de compartir.
- **Ejemplo:** Ejemplo: un anuncio que dice «todos lo usan» apela a la presión social, no a datos.
- **Video YouTube:** `UuJLj5Iqz0M` — «Los géneros periodísticos» (Puntaje Nacional Chile)
- **Voz:** `assets/voz/prepa-espanol-3.mp3`
- **Preguntas fijas (3):**
  1. **Antes de compartir una noticia conviene…**
     - Verificarla en otra fuente confiable ✅ correcta
     - Compartirla rápido
     - Leer solo el título
     - *Por qué:* Contrastar evita difundir errores.
  2. **«¡Cómpralo ya, quedan pocos!» es un recurso de…**
     - Urgencia publicitaria ✅ correcta
     - Información científica
     - Narración
     - *Por qué:* Crea prisa para vender.
  3. **Un hecho se distingue de una opinión porque…**
     - Se puede comprobar ✅ correcta
     - Suena bonito
     - Lo dice mucha gente
     - *Por qué:* Los hechos se verifican.

### 56. `prepa-ciencias-1` — Biología: genética y ADN

- **Banda:** prepa (Preparatoria)
- **Materia:** ciencias (Ciencias)
- **Objetivo:** Entender herencia, genes y cromosomas.
- **Párrafo 1:** El ADN guarda las instrucciones de cada ser vivo en forma de genes. Los humanos tenemos 46 cromosomas en casi todas las células.
- **Párrafo 2:** Heredamos la mitad de los genes de cada progenitor. Algunos rasgos son dominantes (se expresan con una copia) y otros recesivos (necesitan dos).
- **Ejemplo:** Ejemplo: si ambos padres tienen ojos cafés pero portan el gen de ojos claros, un hijo puede tener ojos claros.
- **Video YouTube:** `nmZP7BeN1vk` — «¿Qué es la genética? ADN y gen» (Mangel Ciencia)
- **Voz:** `assets/voz/prepa-ciencias-1.mp3`
- **Preguntas fijas (3):**
  1. **¿Cuántos cromosomas tienen las células humanas?**
     - 46 ✅ correcta
     - 23
     - 92
     - *Por qué:* 46: 23 de cada progenitor.
  2. **Un rasgo recesivo se expresa cuando…**
     - Se heredan dos copias ✅ correcta
     - Se hereda una copia
     - Nunca
     - *Por qué:* Necesita ambas copias.
  3. **¿Qué molécula guarda la información genética?**
     - El ADN ✅ correcta
     - La proteína
     - La glucosa
     - *Por qué:* El ADN, en el núcleo.

### 57. `prepa-ciencias-2` — Física: energía y ondas

- **Banda:** prepa (Preparatoria)
- **Materia:** ciencias (Ciencias)
- **Objetivo:** Relacionar energía, trabajo y tipos de ondas.
- **Párrafo 1:** La energía no se crea ni se destruye: se transforma. La de un objeto en movimiento es cinética; la guardada por su altura, potencial.
- **Párrafo 2:** El sonido es una onda mecánica: necesita un medio. La luz es electromagnética y viaja en el vacío a 300,000 km/s.
- **Ejemplo:** Ejemplo: en una presa, la energía potencial del agua se vuelve cinética y luego eléctrica.
- **Video YouTube:** `HUMNrISQWf4` — «Ondas: amplitud, longitud de onda, periodo y frecuencia» (Server Us Lab's Mx)
- **Voz:** `assets/voz/prepa-ciencias-2.mp3`
- **Preguntas fijas (3):**
  1. **La energía de un objeto en movimiento es…**
     - Cinética ✅ correcta
     - Potencial
     - Térmica
     - *Por qué:* Cinética: de movimiento.
  2. **¿Qué onda NO necesita un medio para viajar?**
     - La luz ✅ correcta
     - El sonido
     - Las olas del mar
     - *Por qué:* La luz viaja en el vacío.
  3. **Al caer, una pelota transforma energía…**
     - Potencial en cinética ✅ correcta
     - Cinética en potencial
     - Eléctrica en sonido
     - *Por qué:* Pierde altura y gana velocidad.

### 58. `prepa-ciencias-3` — Química: enlaces y reacciones

- **Banda:** prepa (Preparatoria)
- **Materia:** ciencias (Ciencias)
- **Objetivo:** Distinguir enlaces iónicos y covalentes y balancear reacciones.
- **Párrafo 1:** En el enlace iónico un átomo cede electrones a otro (sal de mesa, NaCl). En el covalente, los comparten (agua, H₂O).
- **Párrafo 2:** Balancear una reacción es igualar átomos de cada lado: 2H₂ + O₂ → 2H₂O. La materia se conserva.
- **Ejemplo:** Ejemplo: quemar metano: CH₄ + 2O₂ → CO₂ + 2H₂O. Cuenta los átomos: todo cuadra.
- **Video YouTube:** `OpXwatLdyik` — «Enlaces químicos explicados fácil» (Aprendiendo Física y Química con Yisus)
- **Voz:** `assets/voz/prepa-ciencias-3.mp3`
- **Preguntas fijas (3):**
  1. **En el enlace covalente los átomos…**
     - Comparten electrones ✅ correcta
     - Ceden electrones
     - Se repelen
     - *Por qué:* Compartir: covalente.
  2. **Balancea: __H₂ + O₂ → 2H₂O**
     - 2 ✅ correcta
     - 1
     - 4
     - *Por qué:* 2H₂ + O₂ → 2H₂O.
  3. **La ley de conservación de la masa dice que…**
     - La masa total no cambia en una reacción ✅ correcta
     - La masa desaparece
     - Solo importa el volumen
     - *Por qué:* Nada se pierde, todo se transforma.

### 59. `prepa-historia-1` — México contemporáneo

- **Banda:** prepa (Preparatoria)
- **Materia:** historia (Historia y Geografía)
- **Objetivo:** Comprender los cambios políticos y sociales recientes.
- **Párrafo 1:** El siglo XX mexicano pasó del partido hegemónico a la competencia electoral: en 2000 ganó por primera vez la oposición.
- **Párrafo 2:** La apertura comercial (TLCAN en 1994, hoy T-MEC) ató la economía mexicana a la de Estados Unidos y Canadá.
- **Ejemplo:** Ejemplo: las remesas de migrantes y las exportaciones manufactureras son pilares económicos actuales.
- **Video YouTube:** `ag_YNwEnfYQ` — «Recorrido por la historia: México, siglo XX» (@prende_mx (SEP))
- **Voz:** `assets/voz/prepa-historia-1.mp3`
- **Preguntas fijas (3):**
  1. **¿En qué año ganó por primera vez la oposición la presidencia tras décadas?**
     - 2000 ✅ correcta
     - 1968
     - 1988
     - *Por qué:* En 2000, con Vicente Fox.
  2. **El T-MEC es un tratado comercial con…**
     - Estados Unidos y Canadá ✅ correcta
     - España y Francia
     - China y Japón
     - *Por qué:* América del Norte.
  3. **Las remesas son…**
     - Dinero que envían migrantes a sus familias ✅ correcta
     - Impuestos
     - Exportaciones de petróleo
     - *Por qué:* Envíos de quienes trabajan fuera.

### 60. `prepa-historia-2` — Sociedad, economía y derechos

- **Banda:** prepa (Preparatoria)
- **Materia:** historia (Historia y Geografía)
- **Objetivo:** Relacionar derechos humanos, Estado y economía.
- **Párrafo 1:** Los derechos humanos son universales: vida, libertad, educación y salud, sin importar origen o creencias.
- **Párrafo 2:** El Estado recauda impuestos para financiar servicios públicos. La inflación es el aumento general de precios; el desempleo, la falta de trabajo.
- **Ejemplo:** Ejemplo: si los precios suben 10% y tu sueldo no, tu dinero alcanza para menos: eso es perder poder adquisitivo.
- **Video YouTube:** `NLAfV4HLYJk` — «¿Qué son los derechos humanos?» (OACNUDH América Central)
- **Voz:** `assets/voz/prepa-historia-2.mp3`
- **Preguntas fijas (3):**
  1. **Los derechos humanos se caracterizan por ser…**
     - Universales ✅ correcta
     - Solo para ciudadanos ricos
     - Temporales
     - *Por qué:* Son para todas las personas.
  2. **La inflación significa que…**
     - Los precios suben en general ✅ correcta
     - Todo es gratis
     - Hay más empleos
     - *Por qué:* El dinero pierde valor.
  3. **Los impuestos sirven principalmente para…**
     - Financiar servicios públicos ✅ correcta
     - Enriquecer funcionarios
     - Castigar
     - *Por qué:* Escuelas, hospitales, calles.

### 61. `prepa-ingles-1` — Conditionals: if I were you

- **Banda:** prepa (Preparatoria)
- **Materia:** ingles (Inglés)
- **Objetivo:** Usar condicionales para situaciones reales e imaginarias.
- **Párrafo 1:** Primer condicional (posible): If it rains, we will stay home. Segundo (imaginario): If I were rich, I would travel.
- **Párrafo 2:** Fíjate: en el segundo condicional se usa were para todas las personas: If she were here…
- **Ejemplo:** Ejemplo: «If you study, you will pass» — condición real y probable.
- **Video YouTube:** `2lt-Ztil7_U` — «Segundo condicional en inglés» (Inglés Fácil con Monica Cely)
- **Voz:** `assets/voz/prepa-ingles-1.mp3`
- **Preguntas fijas (3):**
  1. **Elige: «If I ___ you, I would apologize».**
     - were ✅ correcta
     - am
     - was being
     - *Por qué:* Segundo condicional: were.
  2. **«If it rains tomorrow, we ___ at home».**
     - will stay ✅ correcta
     - would stay
     - stayed
     - *Por qué:* Primer condicional: will.
  3. **El segundo condicional expresa…**
     - Situaciones imaginarias ✅ correcta
     - Hechos seguros
     - El pasado
     - *Por qué:* Lo que pasaría si…

### 62. `prepa-ingles-2` — Academic English: reading strategies

- **Banda:** prepa (Preparatoria)
- **Materia:** ingles (Inglés)
- **Objetivo:** Leer textos académicos en inglés con estrategia.
- **Párrafo 1:** Antes de leer todo, revisa título, subtítulos y primera frase de cada párrafo: eso es skimming, captar la idea general.
- **Párrafo 2:** Para buscar un dato concreto usa scanning: mueve la vista buscando números, nombres o la palabra clave.
- **Ejemplo:** Ejemplo: para hallar una fecha en un artículo largo, no leas todo: escanea buscando números.
- **Video YouTube:** `sWZ9LNXZSvA` — «Cómo mejorar tu lectura y comprensión en inglés» (English with Lucy)
- **Voz:** `assets/voz/prepa-ingles-2.mp3`
- **Preguntas fijas (3):**
  1. **Skimming sirve para…**
     - Captar la idea general rápido ✅ correcta
     - Memorizar cada palabra
     - Traducir todo
     - *Por qué:* Vista general del texto.
  2. **Scanning se usa para…**
     - Encontrar un dato específico ✅ correcta
     - Leer en voz alta
     - Resumir
     - *Por qué:* Buscar algo concreto.
  3. **«However» en un texto académico indica…**
     - Contraste ✅ correcta
     - Ejemplo
     - Conclusión
     - *Por qué:* However = sin embargo.

## 4. Videos de YouTube (62) — `videos.ts`

Encabezado de `videos.ts`: «Video de clase en español para cada lección del Colegio Patria en Línea. Cada video fue localizado en YouTube y verificado (existe y permite incrustarse) el 2026-12-11. Se incrusta con el reproductor oficial de YouTube y se conserva el enlace a la fuente.»

| # | ID de lección | YouTube ID | Título del video | Canal |
|---|---|---|---|---|
| 1 | `f3-matematicas-1` | `oexd_Dfic_Q` | Aprendiendo a sumar. La suma | Happy Learning Español |
| 2 | `f3-matematicas-2` | `t3aZLhgp9DU` | Resta fácil para niños | ¿Y eso pa' qué sirve? |
| 3 | `f3-matematicas-3` | `vXwLqORIgFM` | Definición de decena para niños de primaria | Mundo Primaria |
| 4 | `f3-espanol-1` | `EbY38O4bm0I` | Aprende las sílabas MA ME MI MO MU y PA PE PI PO PU | El ABCgato |
| 5 | `f3-espanol-2` | `p0eyWoajuP8` | El sustantivo y sus clases | Happy Learning Español |
| 6 | `f3-espanol-3` | `8G_1x2F5AJs` | Mayúscula y punto final en la oración | Repositorio Vídeos SEDUC |
| 7 | `f3-ciencias-1` | `2h4HPvrtE8Y` | Seres vivos y seres no vivos | Julieth Murcia Sarria |
| 8 | `f3-ciencias-2` | `aLNWGLJsXvo` | Partes del cuerpo y los 5 sentidos | Smile and Learn - Español |
| 9 | `f3-historia-1` | `Gvvor0nILjI` | Las familias mexicanas, características y diversidad | TV UNAM |
| 10 | `f3-historia-2` | `fU9kNZCgH0Q` | Día de la Bandera | Secretaría de Marina Armada de México |
| 11 | `f3-ingles-1` | `b6MAFjslcQs` | Canciones bilingües: colores y números en inglés y español | BabyBeatSongs |
| 12 | `f3-ingles-2` | `sx3jP4F0kRo` | Los animales en inglés | Sebibu Kids |
| 13 | `f4-matematicas-1` | `YFtEaVw5k1A` | Aprendiendo a multiplicar. La multiplicación | Happy Learning Español |
| 14 | `f4-matematicas-2` | `6yHOKtIcrMM` | Fracciones: medios y cuartos | ElShowDelNerd |
| 15 | `f4-matematicas-3` | `h5xCiZrmsEY` | Medidas de longitud y unidades de medida | AulaFacil |
| 16 | `f4-espanol-1` | `xCK3JVp1yRQ` | Los verbos | Happy Learning Español |
| 17 | `f4-espanol-2` | `6d7ASGqdIqA` | Caperucita Roja: tiempo de leer | LECTOESCRITURA |
| 18 | `f4-espanol-3` | `RNvlvTitFm0` | Palabras agudas, llanas y esdrújulas | AulaFacil |
| 19 | `f4-ciencias-1` | `QDCohXW6blg` | El ciclo del agua | Happy Learning Español |
| 20 | `f4-ciencias-2` | `LtDpx5HCG_Y` | ¿Qué es la cadena alimenticia? | FlexFlix Kids en Español (Aula365) |
| 21 | `f4-historia-1` | `Q8EqaYUfrSY` | El México prehispánico: historia completa | Curiosity Chronicles |
| 22 | `f4-historia-2` | `fUzyUVbUd1E` | La independencia de México, explicación para niños | Itzy cuentos |
| 23 | `f4-ingles-1` | `zaBGVCYjQLA` | Rutinas diarias en inglés: presente simple | Servicios Educativos YES EMS |
| 24 | `f4-ingles-2` | `BMrJBjmhOxE` | Las comidas que nos gustan en inglés | Inglés en Familia |
| 25 | `f5-matematicas-1` | `Af0ZhDo-f5A` | Ordenando expresiones numéricas: fracciones y decimales | Khan Academy en Español |
| 26 | `f5-matematicas-2` | `ETvdnLWIFhU` | Porcentajes súper fácil, para principiantes | Daniel Carreón |
| 27 | `f5-matematicas-3` | `sbxZkB2XDxA` | Áreas y perímetros de figuras | FIESTIKIDS |
| 28 | `f5-espanol-1` | `a9h05hbxRxo` | Tipos de textos | Profesor Benavides |
| 29 | `f5-espanol-2` | `N4RkNV3mN70` | La oración simple y compuesta | Profe Chévere |
| 30 | `f5-espanol-3` | `W9vn4PU7e9Y` | La oración, el sujeto y el predicado | Happy Learning Español |
| 31 | `f5-ciencias-1` | `ZykXgSqet6A` | El sistema solar | Happy Learning Español |
| 32 | `f5-ciencias-2` | `huVPSc9X61E` | Los estados de la materia y sus cambios | Happy Learning Español |
| 33 | `f5-historia-1` | `LNVz68AhMIY` | La Revolución Mexicana | Miss-Cuentos |
| 34 | `f5-historia-2` | `F-jIRJ2FYYI` | En busca de México: geografía | Los Textos De la Escuela |
| 35 | `f5-ingles-1` | `VLj-Dbz-CWk` | Past simple vs past continuous | Clases de inglés en español |
| 36 | `f5-ingles-2` | `_bigpexl1vI` | Comparativos y superlativos | Inglés con Richard |
| 37 | `f6-matematicas-1` | `9rbriUzAyJo` | Ecuaciones de primer grado | El Profe Luis |
| 38 | `f6-matematicas-2` | `uQO_oBKqypQ` | Regla de tres simple directa | Matemáticas profe Alex |
| 39 | `f6-matematicas-3` | `eTEBvBIz8Ok` | Teorema de Pitágoras súper fácil | Daniel Carreón |
| 40 | `f6-espanol-1` | `y6ZhdPeJUM8` | Técnicas para argumentar | acervo - aprende_mx |
| 41 | `f6-espanol-2` | `um77p7KMkDI` | El género narrativo: cuento y novela | Miss Sherley |
| 42 | `f6-espanol-3` | `RW9cRKSU27U` | Los signos de puntuación: definición, tipos y usos | Estudiando con Jackeline |
| 43 | `f6-ciencias-1` | `d3E7TI-MGkk` | Biología: ¡Vamos a comer células! | @prende_mx (SEP) |
| 44 | `f6-ciencias-2` | `hwgMK_3nBiQ` | Las fuerzas y el movimiento | acervo - aprende_mx |
| 45 | `f6-ciencias-3` | `sBABD9Jefts` | Regularidades en la tabla periódica | Aprende Ciencias en Casa |
| 46 | `f6-historia-1` | `TsnwNXVy4VA` | El último tramo, 1929-2000: México en el siglo XX | El Colegio de México |
| 47 | `f6-historia-2` | `lELd8B3gACo` | Flujos migratorios internacionales | acervo - aprende_mx |
| 48 | `f6-ingles-1` | `zJt_BqfwU34` | Presente perfecto / Present perfect | Soy Miguel Idiomas |
| 49 | `f6-ingles-2` | `mxpZCs2rnkE` | Futuro con going to y will | Inglés con Sara |
| 50 | `prepa-matematicas-1` | `LNw51bNAJIw` | Para qué sirve la factorización | Matemáticas profe Alex |
| 51 | `prepa-matematicas-2` | `Ll7xfe3HoZE` | Qué es función: concepto de función | Matemáticas profe Alex |
| 52 | `prepa-matematicas-3` | `1Dvh2QpL2pw` | Probabilidad fácil desde cero | Angel Cuesta |
| 53 | `prepa-espanol-1` | `I5tgdTkhSVQ` | Cómo hacer un ensayo argumentativo | RedactorIA |
| 54 | `prepa-espanol-2` | `k1tlxiLWUAI` | Pedro Páramo y el realismo mágico | La Página 50 |
| 55 | `prepa-espanol-3` | `UuJLj5Iqz0M` | Los géneros periodísticos | Puntaje Nacional Chile |
| 56 | `prepa-ciencias-1` | `nmZP7BeN1vk` | ¿Qué es la genética? ADN y gen | Mangel Ciencia |
| 57 | `prepa-ciencias-2` | `HUMNrISQWf4` | Ondas: amplitud, longitud de onda, periodo y frecuencia | Server Us Lab's Mx |
| 58 | `prepa-ciencias-3` | `OpXwatLdyik` | Enlaces químicos explicados fácil | Aprendiendo Física y Química con Yisus |
| 59 | `prepa-historia-1` | `ag_YNwEnfYQ` | Recorrido por la historia: México, siglo XX | @prende_mx (SEP) |
| 60 | `prepa-historia-2` | `NLAfV4HLYJk` | ¿Qué son los derechos humanos? | OACNUDH América Central |
| 61 | `prepa-ingles-1` | `2lt-Ztil7_U` | Segundo condicional en inglés | Inglés Fácil con Monica Cely |
| 62 | `prepa-ingles-2` | `sWZ9LNXZSvA` | Cómo mejorar tu lectura y comprensión en inglés | English with Lucy |

## 5. Maestros virtuales (5) — `curriculum.ts` (`TEACHERS`)

### Profa. Valentina Ríos — Maestra virtual de Matemáticas

- **Materia:** matematicas (Matemáticas)
- **Iniciales (avatar):** VR
- **Especialidad:** Especialista en aritmética, álgebra, geometría y probabilidad, de primaria a preparatoria.
- **Temas:** Sumas, restas y tablas; Fracciones y porcentajes; Álgebra y ecuaciones; Geometría y Pitágoras; Funciones y probabilidad
- **Saludo (texto):** «Hola, soy la profesora Valentina. Pregúntame cualquier duda de matemáticas y la resolvemos paso a paso, con ejemplos claros.»
- **Saludo (voz):** `assets/voz/saludo-matematicas.mp3`

### Prof. Andrés Cabrera — Maestro virtual de Español

- **Materia:** espanol (Español)
- **Iniciales (avatar):** AC
- **Especialidad:** Especialista en lectura, redacción, gramática, ortografía y literatura mexicana e hispanoamericana.
- **Temas:** Comprensión de lectura; Redacción y ensayo; Gramática y ortografía; Argumentación y debate; Literatura
- **Saludo (texto):** «Hola, soy el profesor Andrés. Te ayudo a leer mejor, escribir con claridad y entender cualquier texto.»
- **Saludo (voz):** `assets/voz/saludo-espanol.mp3`

### Profa. Mariana Solís — Maestra virtual de Ciencias

- **Materia:** ciencias (Ciencias)
- **Iniciales (avatar):** MS
- **Especialidad:** Especialista en biología, física y química, con explicaciones sencillas y ejemplos de la vida diaria.
- **Temas:** Seres vivos y célula; Cuerpo humano y salud; Fuerza, energía y ondas; Materia, átomos y reacciones; Sistema solar y ecosistemas
- **Saludo (texto):** «Hola, soy la profesora Mariana. Pregúntame de biología, física o química y lo vemos con calma y con ejemplos.»
- **Saludo (voz):** `assets/voz/saludo-ciencias.mp3`

### Prof. Tomás Herrera — Maestro virtual de Historia y Geografía

- **Materia:** historia (Historia y Geografía)
- **Iniciales (avatar):** TH
- **Especialidad:** Especialista en historia de México, geografía, civismo y sociedad contemporánea.
- **Temas:** México prehispánico; Independencia y Revolución; Geografía de México; Población y migración; Derechos y sociedad
- **Saludo (texto):** «Hola, soy el profesor Tomás. Te explico la historia de México y la geografía como una historia que se entiende y se recuerda.»
- **Saludo (voz):** `assets/voz/saludo-historia.mp3`

### Teacher Emily Carter — Maestra virtual de Inglés

- **Materia:** ingles (Inglés)
- **Iniciales (avatar):** EC
- **Especialidad:** Especialista en inglés comunicativo: vocabulario, gramática, lectura y conversación, de básico a avanzado.
- **Temas:** Vocabulario diario; Presente, pasado y futuro; Comparativos y condicionales; Lectura en inglés; Conversación práctica
- **Saludo (texto):** «Hi! Soy la teacher Emily. Pregúntame en español o en inglés y practicamos juntos, sin miedo a equivocarte.»
- **Saludo (voz):** `assets/voz/saludo-ingles.mp3`

## 6. Recorrido de bienvenida (6 pasos) — `tour.tsx`

Se muestra la primera vez que alguien entra; se puede saltar en cualquier paso y volver a verlo desde el menú o el pie de página. Encabezado de cada paso: «Recorrido de bienvenida · Paso N de 6». Botones: «Saltar recorrido», «Anterior», «Siguiente», y en el último paso «Empezar a estudiar» y «Ver inscripciones». Teclas: Escape cierra, flechas ← → cambian de paso.

### Paso 1. Bienvenido al Colegio Patria en Línea

«Aquí estudias primaria, secundaria y preparatoria 100% en línea, a tu ritmo, desde tu teléfono o tu computadora, sin salir de casa.» / «Este recorrido te explica en unos pasos cómo funciona la escuela. Puedes saltarlo cuando quieras y volver a verlo después desde el menú.»

### Paso 2. Los niveles: primaria, secundaria y preparatoria

«La escuela cubre toda la educación básica y la preparatoria, grado por grado:» Chips: «Primaria · 1° a 6° grado», «Secundaria · 1° a 3° grado», «Preparatoria · Semestres 1 a 6». «Eliges tu grado y entras a tu salón, con tus lecciones por materia y tu plan semanal de clases, de lunes a viernes.»

### Paso 3. Las materias y tus maestros

«Estudias las materias de siempre, y cada materia tiene su maestro virtual especializado, con su propia voz, al que le puedes preguntar tus dudas en cualquier momento:» Lista dinámica de los 5 maestros (materia · nombre, con iniciales y color de la materia).

### Paso 4. Lecciones con video y voz

«Cada lección es corta y clara, y trae todo junto:» ✓ «Video de clase en español, explicado paso a paso.» ✓ «La voz de tu maestro: un botón para escuchar la lección leída en voz alta en español, con reproducir, pausar y detener.» ✓ «Ejercicios con respuesta al momento, para practicar lo aprendido.» ✓ «Tu maestro de la materia, listo para responder tus dudas de la clase.» Chips con las 5 materias.

### Paso 5. Exámenes de preparación y tu avance

«Para llegar seguro a tus exámenes, la escuela trae práctica tipo examen y simulacros por grado con preguntas de todas las materias, como en un examen de verdad.» / «Cada clase, práctica y examen que terminas se guarda en tu avance, para que veas cuánto has progresado en cada materia.»

### Paso 6. Colegiaturas

«Tú eliges cómo estudiar:» Tarjeta 1: «$849 MXN al mes» (precio dinámico `price`) — «Toda la escuela: todos los niveles, materias, maestros, videos, voces y exámenes. Al entrar empieza tu prueba gratis de 24 horas.» Tarjeta 2: «$240 MXN por clase» (precio dinámico `priceClase`) — «Una clase suelta de una hora, clase por clase. Al entrar tienes 24 horas para tomarla.» / «Pagas con tarjeta o transferencia y tu código de acceso te llega por correo. Desde 4 clases al mes, te conviene la mensualidad.»

## 7. Generador de exámenes y práctica — `practice.ts` y `App.tsx`

### Examen de preparación (`examQuestions`, `practice.ts`)

- **Composición:** 15 preguntas en total = **10 preguntas mixtas** (`mixedReview(grade, 10)`) + **5 preguntas de matemáticas** (`mathPractice(grade, 5)`), revueltas en orden aleatorio al final.
- **Las 10 mixtas** salen del banco fijo de preguntas de las lecciones de la banda del grado (`lessonsForBand(grade.band)`): se juntan las 3 preguntas fijas de cada lección de esa banda, se revuelven y se toman las primeras 10. Ejemplo: banda f3 tiene 12 lecciones × 3 preguntas = 36 preguntas en el banco; banda prepa tiene 13 lecciones × 3 = 39.
- **Las 5 de matemáticas** se generan al azar en el momento con `mathQuestion(grade)`, según el grado (ver tabla abajo); se descartan las repetidas (conjunto `seen`, máximo 200 intentos).
- **Tiempo límite: 20 minutos** (`timeLimitSec={20 * 60}` en `App.tsx`). Al llegar a 0 el examen se termina solo y se registra el resultado. Texto en pantalla: «15 preguntas de todas las materias · 20 minutos. Lee con calma y elige la mejor respuesta.» y «✓ 20 minutos con reloj, como un examen de verdad».
- **Opciones:** en `curriculum.ts` la primera opción es siempre la correcta; en pantalla se revuelven con `shuffledOptions(q, seed)`, que rota las 3 opciones según la semilla (`seed + idx * 7 + longitud de la pregunta`).
- **Resultado:** porcentaje con etiquetas: ≥80% «Sobresaliente» / «Excelente trabajo.», ≥50% «Aprobado» / «Buen desempeño. Continúa así.», <50% «A repasar» / «Es necesario repasar este tema.» El resultado se guarda en el avance del alumno.

### Práctica tipo examen (`App.tsx`, sección «Práctica tipo examen»)

- **Matemáticas:** 10 ejercicios generados para el nivel (`mathPractice(grade, 10)` por defecto). Texto: «10 ejercicios generados para tu nivel: cuentas, fracciones, porcentajes, álgebra y más, según tu grado.»
- **Repaso mixto:** 8 preguntas de todas las materias del grado (`mixedReview(grade, 8)` por defecto). Texto: «8 preguntas de todas las materias de tu grado, como en un examen de verdad.»
- Sin límite de tiempo en la práctica (el temporizador solo existe en el examen).

### Cómo se generan las preguntas de matemáticas (`mathQuestion`, por grado)

| Grado | Tipos de pregunta generada |
|---|---|---|
| 1°–2° primaria (máx. 20 / 90) | Suma de dos números o resta (50/50) |
| 3° primaria | Multiplicación de 1 dígito (60%) o suma de 3 cifras |
| 4° primaria | División exacta, mitad/cuarta parte de 24/36/48/60/80/100, o multiplicación de 2 cifras × 1 dígito |
| 5°–6° primaria | Porcentaje de 100/200/300/400/500/800; área de rectángulo; suma de decimales; fracción de 60/90/120/150/240 |
| Secundaria | Suma de enteros con signo; ecuación x + a; regla de tres (cuadernos); Pitágoras (ternas 3-4-5, 6-8-10, 5-12-13, 9-12-15, 8-15-17); potencias ²/³ |
| Preparatoria | Evaluar f(x) = mx + b; raíces de (x−r1)(x−r2) = 0; probabilidad en urna (con simplificación por MCD); promedio de 4 valores; aumento porcentual de precio |

Cada pregunta numérica lleva 3 opciones (la correcta y 2 distractores cercanos) y una explicación (`why`) con la operación resuelta.

### Plan semanal (`weeklyPlan`, `curriculum.ts`)

Una clase por día, de lunes a viernes, por grado. Lecciones del plan por grado:

| Grado | Lunes | Martes | Miércoles | Jueves | Viernes |
|---|---|---|---|---|---|
| 1° de primaria | Sumar hasta el 20 (`f3-matematicas-1`) | Sustantivos: nombrar el mundo (`f3-espanol-2`) | Seres vivos y no vivos (`f3-ciencias-1`) | Los símbolos de México (`f3-historia-2`) | Colors and numbers (`f3-ingles-1`) |
| 2° de primaria | Restar quitando (`f3-matematicas-2`) | La oración y el punto (`f3-espanol-3`) | Mi cuerpo y los sentidos (`f3-ciencias-2`) | Mi familia y mi comunidad (`f3-historia-1`) | Animals and family (`f3-ingles-2`) |
| 3° de primaria | Medir: metros, litros y kilos (`f4-matematicas-3`) | Verbos en acción (`f4-espanol-1`) | El ciclo del agua (`f4-ciencias-1`) | La Independencia de México (`f4-historia-2`) | My day: rutinas en inglés (`f4-ingles-1`) |
| 4° de primaria | Multiplicar es sumar muchas veces (`f4-matematicas-1`) | Comprender lo que lees (`f4-espanol-2`) | Ecosistemas y cadenas alimentarias (`f4-ciencias-2`) | México prehispánico: mayas y mexicas (`f4-historia-1`) | Food and likes (`f4-ingles-2`) |
| 5° de primaria | Porcentajes en la vida diaria (`f5-matematicas-2`) | Sujeto y predicado (`f5-espanol-3`) | El sistema solar (`f5-ciencias-1`) | Geografía de México (`f5-historia-2`) | Past simple: yesterday (`f5-ingles-1`) |
| 6° de primaria | Área y perímetro (`f5-matematicas-3`) | Tipos de texto: cuento, noticia y poema (`f5-espanol-1`) | Materia y sus cambios (`f5-ciencias-2`) | La Revolución Mexicana (`f5-historia-1`) | Comparatives: bigger, faster (`f5-ingles-2`) |
| 1° de secundaria | Números con signo y ecuaciones (`f6-matematicas-1`) | Literatura: cuento y novela (`f6-espanol-2`) | Química: átomos y tabla periódica (`f6-ciencias-3`) | Geografía: población y migración (`f6-historia-2`) | Present perfect (`f6-ingles-1`) |
| 2° de secundaria | Proporcionalidad y regla de tres (`f6-matematicas-2`) | Signos de puntuación (`f6-espanol-3`) | Biología: la célula (`f6-ciencias-1`) | México en el siglo XX (`f6-historia-1`) | Future plans: going to y will (`f6-ingles-2`) |
| 3° de secundaria | Teorema de Pitágoras (`f6-matematicas-3`) | Argumentar y debatir (`f6-espanol-1`) | Física: fuerza y movimiento (`f6-ciencias-2`) | Geografía: población y migración (`f6-historia-2`) | Present perfect (`f6-ingles-1`) |
| Prepa · Semestre 1 | Álgebra: factorización y cuadráticas (`prepa-matematicas-1`) | Literatura mexicana e hispanoamericana (`prepa-espanol-2`) | Química: enlaces y reacciones (`prepa-ciencias-3`) | Sociedad, economía y derechos (`prepa-historia-2`) | Conditionals: if I were you (`prepa-ingles-1`) |
| Prepa · Semestre 2 | Funciones y gráficas (`prepa-matematicas-2`) | Análisis de textos y medios (`prepa-espanol-3`) | Biología: genética y ADN (`prepa-ciencias-1`) | México contemporáneo (`prepa-historia-1`) | Academic English: reading strategies (`prepa-ingles-2`) |
| Prepa · Semestre 3 | Probabilidad y estadística (`prepa-matematicas-3`) | El ensayo argumentativo (`prepa-espanol-1`) | Física: energía y ondas (`prepa-ciencias-2`) | Sociedad, economía y derechos (`prepa-historia-2`) | Conditionals: if I were you (`prepa-ingles-1`) |
| Prepa · Semestre 4 | Álgebra: factorización y cuadráticas (`prepa-matematicas-1`) | Literatura mexicana e hispanoamericana (`prepa-espanol-2`) | Química: enlaces y reacciones (`prepa-ciencias-3`) | México contemporáneo (`prepa-historia-1`) | Academic English: reading strategies (`prepa-ingles-2`) |
| Prepa · Semestre 5 | Funciones y gráficas (`prepa-matematicas-2`) | Análisis de textos y medios (`prepa-espanol-3`) | Biología: genética y ADN (`prepa-ciencias-1`) | Sociedad, economía y derechos (`prepa-historia-2`) | Conditionals: if I were you (`prepa-ingles-1`) |
| Prepa · Semestre 6 | Probabilidad y estadística (`prepa-matematicas-3`) | El ensayo argumentativo (`prepa-espanol-1`) | Física: energía y ondas (`prepa-ciencias-2`) | México contemporáneo (`prepa-historia-1`) | Academic English: reading strategies (`prepa-ingles-2`) |

## 8. Textos exactos de venta — `App.tsx`

Precios configurables en el artefacto (`sale`): **$240 MXN por clase suelta de una hora** (`priceClase`) y **$849 MXN al mes** (`priceClase`/`price` en el código: `price: 849, priceClase: 240`). WhatsApp: **998 183 8125** (`9981838125`). Concepto de transferencia: **«patria»**. Pago: tarjeta por Stripe o transferencia a la CLABE Spin.

### Héroe (portada)

- Etiqueta: «Educación básica y media superior · Modalidad en línea»
- Título (H1): «Formación académica de primaria a preparatoria»
- Texto: «En el Colegio Patria en Línea estudias primaria, secundaria y preparatoria sin salir de casa: clases y lecciones por grado, maestros virtuales especializados en cada asignatura, cada uno con su propia voz, video de clase en español en cada lección y exámenes de preparación para medir tu avance.»
- Botones: «Comenzar a estudiar» (o «Continuar mis estudios, [nombre]» si hay perfil) · «Conocer a los maestros» · «Ver recorrido de bienvenida»
- Subtexto: «Lecciones cortas y claras, ejercicios con respuesta al momento, exámenes de preparación y tu avance guardado.»
- Precio: «$240 MXN por clase de una hora · o $849 MXN al mes, todo incluido»
- Imagen: «Biblioteca institucional del colegio: estudiantes adultos estudiando con libros y laptop frente a la fachada clásica del plantel»

### Niveles educativos

«Primaria, secundaria y preparatoria. Selecciona tu grado para ingresar a tu salón: cada grado cuenta con sus lecciones por asignatura y su plan semanal de clases.»

### Plan de estudios

«Asignaturas de Matemáticas, Español, Ciencias, Historia y Geografía e Inglés en cada grado, con video de clase en español en cada lección y exámenes de preparación para medir el avance académico.»

**Exámenes de preparación:**
- «Simulacros por grado con preguntas de todas las materias.»
- «15 preguntas con tiempo, como un examen de verdad, y resultado al momento.»
- «Cada examen se guarda en tu avance para ver cómo mejoras semana a semana.»
- «Hay exámenes de preparación para primaria, secundaria y preparatoria.»
- Botón: «Presentar un examen de preparación»

**Estructura académica:**
- «Primaria de 1° a 6°, secundaria de 1° a 3° y preparatoria de semestre 1 a 6.»
- «Clases y lecciones por grado en Matemáticas, Español, Ciencias, Historia y Geografía e Inglés.»
- «Plan de clases de la semana, práctica diaria y repaso mixto.»
- «Maestros virtuales por asignatura, cada uno con su propia voz que te lee la lección, y avance guardado por alumno.»

### Maestros por asignatura

«Planta docente virtual especializada en cada asignatura, capacitada con el contenido completo de su materia. Cada maestro tiene su propia voz: escúchalo aquí y en cada lección de su materia, y consulta tus dudas en cualquier momento.»

Tarjeta extra: «Atención a dudas académicas» — «Entra con tu maestro de la materia y pregúntale directamente.» — Botón: «Preguntar a un maestro»

### Calendario de clases

«Plan semanal de [grado]: una clase por día, de lunes a viernes, cada una con su video.» — Botón: «Consultar el calendario completo»

### Inscripciones y colegiaturas

«Primaria, secundaria y preparatoria en línea: clases y lecciones por grado, maestros virtuales por asignatura, práctica, exámenes de preparación y tu avance guardado. Paga con tarjeta por Stripe o por transferencia a la CLABE Spin con concepto «patria»; tu pago se detecta solo y tu código llega a tu correo.»

**Clase suelta · pagas clase por clase — $240 MXN/clase:**
- «Una clase de una hora con video, lección y ejercicios, sin compromiso de mes»
- «Tu código te abre la escuela 24 horas para tomarla»
- «Ideal para probar o reforzar un tema»
- Botón: «Tomar una clase · $240»

**Mensualidad · toda la escuela — $849 MXN/mes:**
- «Todas las materias, grados, maestros y videos de clase, todo el mes»
- «Exámenes de preparación y avance guardado»
- «Prueba gratis de 24 horas al entrar con tu código»
- Botón: «Inscribirme por mes · $849»

«¿Cuál te conviene? Si tomas 4 clases o más al mes, la mensualidad te sale más barata. Tarjeta por Stripe o transferencia Spin, en las dos opciones.»

### Proceso de estudio (3 pasos)

1. «Elige tu grado» — «Primaria, secundaria o preparatoria: entra a tu salón y sigue tu plan de clases de la semana.»
2. «Toma tus clases» — «Lecciones cortas y claras por materia, con ejercicios y respuesta al momento en tu teléfono o computadora.»
3. «Pregunta y examínate» — «Resuelve tus dudas con tu maestro virtual y mide tu avance con exámenes de preparación.»

### Página de inscripción

- Etiqueta: «Inscripción · Colegio Patria en Línea»
- Título: «$240 por clase o $849 al mes: tú eliges»
- Texto: «Clase suelta de una hora por $240 MXN, pagando clase por clase, o mensualidad de $849 MXN con toda la escuela incluida. Primaria, secundaria y preparatoria en línea, con clases por grado, maestros virtuales por asignatura y exámenes de preparación. Paga con tarjeta por Stripe o por transferencia; tu pago se detecta solo y tu código llega a tu correo.»
- Botón si el acceso está activo: «Tu acceso está activo · Entrar a mi salón»

**1. Regístrate y paga** — campos: «¿Qué quieres comprar?» (Clase suelta · $240 / Mensualidad · $849/mes), «Tu nombre», «Tu correo (ahí llega tu código)», «¿Cómo vas a pagar?» (Tarjeta (Stripe) / Transferencia Spin). Botón: «Registrar mi [clase suelta de una hora / mensualidad] · $[monto] MXN».

Tras el registro: «Registro concluido. Tu folio es [folio] · [plan] de $[monto] MXN.» Tarjeta: «Ahora paga con tu tarjeta en el botón de Stripe de aquí al lado. En cuanto Stripe confirme el pago, se detecta solo y tu código llega a tu correo.» Transferencia: «Ahora haz tu transferencia con los datos de aquí al lado, con concepto «patria». En cuanto se detecte tu pago, tu código llega a tu correo.»

**¿Ya pagaste? Consulta tu activación** — campos Folio y Correo, botón «Consultar mi pago». Mensajes: pago confirmado: «Pago confirmado. Tu código de acceso es [código]. Ya quedó guardado en este dispositivo.» Pendiente: «Tu pago todavía se está verificando. La detección es automática: en cuanto se confirme, tu código llega a tu correo. Vuelve a consultar en unos minutos.» Rechazado: «Este pago fue rechazado. Revisa el monto y el concepto, o escríbenos por WhatsApp para aclararlo.» No encontrado: «No encontramos ese folio con ese correo. Revisa que estén escritos igual que al inscribirte.»

**¿Ya tienes tu código de acceso?** — campo «Tu código, ej. ABCD-1234», botón «Entrar». Nota: «Si compraste clase suelta, al entrar por primera vez tienes 24 horas para tomar tu clase de una hora. Si es mensualidad, al entrar empieza tu prueba gratis de 24 horas y después sigues con tu mes activo.»

**2. Formas de pago**
- «Tarjeta por Stripe · $[monto] MXN[/mes / por clase]» — «Pago seguro con tarjeta. En cuanto Stripe confirma, tu acceso se activa solo y tu código llega a tu correo.» Botón: «Pagar $[monto] con tarjeta (Stripe) ↗». Si no hay enlace configurado: «El enlace de pago con tarjeta se está configurando. Mientras, paga por transferencia o escríbenos por WhatsApp.»
- «Transferencia a la CLABE Spin · $[monto] MXN» — datos: CLABE (configurable), Institución: «Spin by OXXO», Titular (configurable), «Monto exacto: $[monto] MXN ([plan])», «Concepto: patria». Nota: «Es muy importante escribir el concepto patria y el monto exacto: así tu pago se detecta solo y tu código llega a tu correo.» Si no hay CLABE: «La CLABE Spin se está configurando. Escríbenos por WhatsApp y te pasamos los datos para tu transferencia con concepto «patria».»
- Botón: «WhatsApp 998 183 8125 · Aclaraciones». Mensaje prellenado (clase): «Hola, quiero tomar una clase suelta de una hora en el Colegio Patria en Línea ($240 MXN).» Mensaje prellenado (mensual): «Hola, quiero inscribirme al Colegio Patria en Línea ($849 MXN al mes).»

**QR de inscripción** — «Escanea el código con tu teléfono para inscribirte por WhatsApp, o compártelo con quien quiera estudiar.» Pie: «Colegio Patria en Línea · $240/clase · $849/mes»

### Pie de página

- «Colegio Patria en Línea» — lema: «Estudio · Disciplina · Superación»
- «Institución de educación en línea de primaria, secundaria y preparatoria: clases con video en español y la voz de tu maestro en cada lección, maestros por asignatura, exámenes de preparación y avance académico guardado.»
- «Colegio Patria en Línea · Primaria · Secundaria · Preparatoria · Modalidad en línea»

### Garantía

**No verificado — no existe ningún texto de garantía, reembolso ni devolución en `App.tsx`.** Se buscó «garant», «reembolso» y «devolución» en todo el archivo sin resultados.

### Nota sobre validez SEP / certificado

**No verificado — no existe ninguna nota sobre validez SEP, INEA, CENEVAL, certificado oficial ni validez oficial en `App.tsx` ni en `curriculum.ts`.** Se buscó «SEP», «validez», «certific», «INEA», «CENEVAL», «oficial» y «academia» sin resultados en los textos visibles de la app. La app no dice en ningún lado que el certificado lo dé el INEA o la SEP, ni que carezca de validez oficial.

## 9. Mapeo de voces — `voices.ts`

Encabezado de `voices.ts`: «Voz de cada maestro virtual del Colegio Patria en Línea. Cada materia tiene su propia voz, distinta de las demás, grabada en español mexicano: una grabación por lección (el maestro lee el título, el objetivo, el contenido y el ejemplo) y un saludo por maestro. Los archivos viven en assets/voz y se cargan solo al reproducirlos.»

Regla del mapeo: cada lección `X` usa `assets/voz/X.mp3`. Los 67 archivos MP3 (62 lecciones + 5 saludos) existen en disco en `client/src/assets/voz/` (verificado 2026-12-11).

### Voces por lección (62)

| ID de lección | Maestro (materia) | Archivo MP3 |
|---|---|---|
| `f3-matematicas-1` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/f3-matematicas-1.mp3` |
| `f3-matematicas-2` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/f3-matematicas-2.mp3` |
| `f3-matematicas-3` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/f3-matematicas-3.mp3` |
| `f3-espanol-1` | Prof. Andrés Cabrera (Español) | `assets/voz/f3-espanol-1.mp3` |
| `f3-espanol-2` | Prof. Andrés Cabrera (Español) | `assets/voz/f3-espanol-2.mp3` |
| `f3-espanol-3` | Prof. Andrés Cabrera (Español) | `assets/voz/f3-espanol-3.mp3` |
| `f3-ciencias-1` | Profa. Mariana Solís (Ciencias) | `assets/voz/f3-ciencias-1.mp3` |
| `f3-ciencias-2` | Profa. Mariana Solís (Ciencias) | `assets/voz/f3-ciencias-2.mp3` |
| `f3-historia-1` | Prof. Tomás Herrera (Historia y Geografía) | `assets/voz/f3-historia-1.mp3` |
| `f3-historia-2` | Prof. Tomás Herrera (Historia y Geografía) | `assets/voz/f3-historia-2.mp3` |
| `f3-ingles-1` | Teacher Emily Carter (Inglés) | `assets/voz/f3-ingles-1.mp3` |
| `f3-ingles-2` | Teacher Emily Carter (Inglés) | `assets/voz/f3-ingles-2.mp3` |
| `f4-matematicas-1` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/f4-matematicas-1.mp3` |
| `f4-matematicas-2` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/f4-matematicas-2.mp3` |
| `f4-matematicas-3` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/f4-matematicas-3.mp3` |
| `f4-espanol-1` | Prof. Andrés Cabrera (Español) | `assets/voz/f4-espanol-1.mp3` |
| `f4-espanol-2` | Prof. Andrés Cabrera (Español) | `assets/voz/f4-espanol-2.mp3` |
| `f4-espanol-3` | Prof. Andrés Cabrera (Español) | `assets/voz/f4-espanol-3.mp3` |
| `f4-ciencias-1` | Profa. Mariana Solís (Ciencias) | `assets/voz/f4-ciencias-1.mp3` |
| `f4-ciencias-2` | Profa. Mariana Solís (Ciencias) | `assets/voz/f4-ciencias-2.mp3` |
| `f4-historia-1` | Prof. Tomás Herrera (Historia y Geografía) | `assets/voz/f4-historia-1.mp3` |
| `f4-historia-2` | Prof. Tomás Herrera (Historia y Geografía) | `assets/voz/f4-historia-2.mp3` |
| `f4-ingles-1` | Teacher Emily Carter (Inglés) | `assets/voz/f4-ingles-1.mp3` |
| `f4-ingles-2` | Teacher Emily Carter (Inglés) | `assets/voz/f4-ingles-2.mp3` |
| `f5-matematicas-1` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/f5-matematicas-1.mp3` |
| `f5-matematicas-2` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/f5-matematicas-2.mp3` |
| `f5-matematicas-3` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/f5-matematicas-3.mp3` |
| `f5-espanol-1` | Prof. Andrés Cabrera (Español) | `assets/voz/f5-espanol-1.mp3` |
| `f5-espanol-2` | Prof. Andrés Cabrera (Español) | `assets/voz/f5-espanol-2.mp3` |
| `f5-espanol-3` | Prof. Andrés Cabrera (Español) | `assets/voz/f5-espanol-3.mp3` |
| `f5-ciencias-1` | Profa. Mariana Solís (Ciencias) | `assets/voz/f5-ciencias-1.mp3` |
| `f5-ciencias-2` | Profa. Mariana Solís (Ciencias) | `assets/voz/f5-ciencias-2.mp3` |
| `f5-historia-1` | Prof. Tomás Herrera (Historia y Geografía) | `assets/voz/f5-historia-1.mp3` |
| `f5-historia-2` | Prof. Tomás Herrera (Historia y Geografía) | `assets/voz/f5-historia-2.mp3` |
| `f5-ingles-1` | Teacher Emily Carter (Inglés) | `assets/voz/f5-ingles-1.mp3` |
| `f5-ingles-2` | Teacher Emily Carter (Inglés) | `assets/voz/f5-ingles-2.mp3` |
| `f6-matematicas-1` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/f6-matematicas-1.mp3` |
| `f6-matematicas-2` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/f6-matematicas-2.mp3` |
| `f6-matematicas-3` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/f6-matematicas-3.mp3` |
| `f6-espanol-1` | Prof. Andrés Cabrera (Español) | `assets/voz/f6-espanol-1.mp3` |
| `f6-espanol-2` | Prof. Andrés Cabrera (Español) | `assets/voz/f6-espanol-2.mp3` |
| `f6-espanol-3` | Prof. Andrés Cabrera (Español) | `assets/voz/f6-espanol-3.mp3` |
| `f6-ciencias-1` | Profa. Mariana Solís (Ciencias) | `assets/voz/f6-ciencias-1.mp3` |
| `f6-ciencias-2` | Profa. Mariana Solís (Ciencias) | `assets/voz/f6-ciencias-2.mp3` |
| `f6-ciencias-3` | Profa. Mariana Solís (Ciencias) | `assets/voz/f6-ciencias-3.mp3` |
| `f6-historia-1` | Prof. Tomás Herrera (Historia y Geografía) | `assets/voz/f6-historia-1.mp3` |
| `f6-historia-2` | Prof. Tomás Herrera (Historia y Geografía) | `assets/voz/f6-historia-2.mp3` |
| `f6-ingles-1` | Teacher Emily Carter (Inglés) | `assets/voz/f6-ingles-1.mp3` |
| `f6-ingles-2` | Teacher Emily Carter (Inglés) | `assets/voz/f6-ingles-2.mp3` |
| `prepa-matematicas-1` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/prepa-matematicas-1.mp3` |
| `prepa-matematicas-2` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/prepa-matematicas-2.mp3` |
| `prepa-matematicas-3` | Profa. Valentina Ríos (Matemáticas) | `assets/voz/prepa-matematicas-3.mp3` |
| `prepa-espanol-1` | Prof. Andrés Cabrera (Español) | `assets/voz/prepa-espanol-1.mp3` |
| `prepa-espanol-2` | Prof. Andrés Cabrera (Español) | `assets/voz/prepa-espanol-2.mp3` |
| `prepa-espanol-3` | Prof. Andrés Cabrera (Español) | `assets/voz/prepa-espanol-3.mp3` |
| `prepa-ciencias-1` | Profa. Mariana Solís (Ciencias) | `assets/voz/prepa-ciencias-1.mp3` |
| `prepa-ciencias-2` | Profa. Mariana Solís (Ciencias) | `assets/voz/prepa-ciencias-2.mp3` |
| `prepa-ciencias-3` | Profa. Mariana Solís (Ciencias) | `assets/voz/prepa-ciencias-3.mp3` |
| `prepa-historia-1` | Prof. Tomás Herrera (Historia y Geografía) | `assets/voz/prepa-historia-1.mp3` |
| `prepa-historia-2` | Prof. Tomás Herrera (Historia y Geografía) | `assets/voz/prepa-historia-2.mp3` |
| `prepa-ingles-1` | Teacher Emily Carter (Inglés) | `assets/voz/prepa-ingles-1.mp3` |
| `prepa-ingles-2` | Teacher Emily Carter (Inglés) | `assets/voz/prepa-ingles-2.mp3` |

### Saludos por maestro (5)

| Materia | Maestro | Archivo MP3 | Texto del saludo |
|---|---|---|---|
| Matemáticas | Profa. Valentina Ríos | `assets/voz/saludo-matematicas.mp3` | Hola, soy la profesora Valentina. Pregúntame cualquier duda de matemáticas y la resolvemos paso a paso, con ejemplos claros. |
| Español | Prof. Andrés Cabrera | `assets/voz/saludo-espanol.mp3` | Hola, soy el profesor Andrés. Te ayudo a leer mejor, escribir con claridad y entender cualquier texto. |
| Ciencias | Profa. Mariana Solís | `assets/voz/saludo-ciencias.mp3` | Hola, soy la profesora Mariana. Pregúntame de biología, física o química y lo vemos con calma y con ejemplos. |
| Historia y Geografía | Prof. Tomás Herrera | `assets/voz/saludo-historia.mp3` | Hola, soy el profesor Tomás. Te explico la historia de México y la geografía como una historia que se entiende y se recuerda. |
| Inglés | Teacher Emily Carter | `assets/voz/saludo-ingles.mp3` | Hi! Soy la teacher Emily. Pregúntame en español o en inglés y practicamos juntos, sin miedo a equivocarte. |

## 10. Sin verificar

- **Garantía / reembolso:** no hay texto de garantía en el artefacto (ver §8).
- **Nota sobre validez SEP / certificado oficial:** no hay ninguna mención en el artefacto (ver §8).
- **Enlaces de pago Stripe reales y CLABE real:** son valores configurables por el creador (`sale.stripeUrl`, `sale.stripeUrlClase`, `sale.clabe`, `sale.holder`); en el código fuente vienen vacíos y no se inspeccionó la base de datos del artefacto (`app.db`), por lo que sus valores actuales quedan no verificados.
- **Contenido de los audios MP3:** se verificó que los 67 archivos existen en disco, pero no se escuchó su contenido; la correspondencia voz–maestro se deduce del nombre del archivo y del mapeo en `voices.ts`.
- **Disponibilidad actual de los 62 videos de YouTube:** `videos.ts` afirma que se verificaron el 2026-12-11; no se re-verificó cada video en esta inspección.
