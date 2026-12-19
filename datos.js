/* Datos leídos de AulaESCI. Son una foto del momento indicado en «actualizado»: se regeneran cada vez que Claude vuelve a leer el aula. */
window.DATOS = {
  actualizado: '2026-12-09T19:05',

  /* Nombres y colores de las asignaturas que aparecen en tareas y notas */
  asig: {
    business:      { nombre: 'Business Organization', emoji: '📊', color: 'var(--c-bus)' },
    communication: { nombre: 'Communication Techniques', emoji: '🗣️', color: 'var(--c-com)' },
    francais:      { nombre: 'Français', emoji: '🇫🇷', color: 'var(--c-fra)' },
    mates:         { nombre: 'Mathematics', emoji: '📐', color: 'var(--c-mat)' }
  },

  /* tipo: 'examen' | 'entrega' | 'seminario' | 'otro'. peso: % de la nota final (pesoEst: true = estimado, sin confirmar en el plan docente).
     El color de importancia lo calcula cal.js a partir de tipo, peso y fecha. */
  /* Tareas, ya ordenadas por prioridad (la primera es la más urgente). estado: 'pendiente' | 'entregada' */
  tareas: [
    { t: 'Self-assessment', asig: 'business', donde: 'Class Participation', vence: '2026-12-02T11:17', estado: 'entregada', tipo: 'otro',
      porque: 'Calificada: 6,0.' },
    { t: 'Seminar Activity 7', asig: 'business', donde: 'Seminarios (grupo 302)', vence: '2026-11-11T23:30', estado: 'entregada', tipo: 'seminario',
      porque: 'Calificada: 8,8.' },
    { t: 'Problem Set H', asig: 'mates', donde: 'Seminaris', vence: '2026-11-12T08:00', estado: 'entregada', tipo: 'seminario',
      porque: 'Entregado y calificado: 6,0.' },
    { t: 'Problem Set I', asig: 'mates', donde: 'Seminaris', vence: '2026-11-19T08:00', estado: 'entregada', tipo: 'seminario',
      porque: 'Enviado y pendiente de calificar (intento 1 de 2).' },
    { t: 'Final Presentations', asig: 'communication', donde: 'Presentación final', vence: '2026-11-19T12:00', estado: 'entregada', tipo: 'entrega', peso: 20,
      porque: 'Enviada por el grupo 5 (302). Calificada: 6,0.' },
    { t: 'Final Project · documento (PDF/Word)', asig: 'business', donde: 'Final Project', vence: '2026-11-22T23:59', estado: 'entregada', tipo: 'entrega', peso: 15,
      porque: 'Enviado el 22 de noviembre y pendiente de calificar.' },
    { t: 'Final Project · presentación (PPT)', asig: 'business', donde: 'Final Project', vence: '2026-11-22T23:59', estado: 'entregada', tipo: 'entrega', peso: 5,
      porque: 'Enviada el 22 de noviembre. Las exposiciones son del 23 al 25 de noviembre: 10 min + 5 de preguntas.' },
    { t: 'Problem Set J', asig: 'mates', donde: 'Seminaris', vence: '2026-11-26T08:00', estado: 'entregada', tipo: 'seminario',
      porque: 'Enviado el 24 de noviembre y pendiente de calificar (intento 1 de 2).' },
    { t: 'News article · presentación (PPT)', asig: 'business', donde: 'News article Presentation', vence: '2026-11-11T23:59', estado: 'entregada', tipo: 'entrega',
      porque: 'Calificada: 7,2.' }
  ],

  /* Fechas que no son entregas */
  fechas: [
    { t: 'Midterm 2 de Mathematics', asig: 'mates', desde: '2026-11-16', hora: '08:30', tipo: 'examen', peso: 20, nota: 'Lectures 7–16, 10 preguntas tipo test. Ese día la clase de las 8:30 es en la Sala de Actos.' },
    { t: 'Examen parcial 2', asig: 'francais', desde: '2026-11-17', tipo: 'examen', peso: 10, nota: 'Parcial de francés (10 % del trimestre). Entra: verbos en -ER, negación (ne… pas, ne… jamais), en / au / aux, posesivos (mon, ma…), quel / quelle, il y a / il fait.' },
    { t: 'Exposiciones del Final Project', asig: 'business', desde: '2026-11-23', hasta: '2026-11-25', tipo: 'entrega', peso: 5, nota: 'De 9:45 a 10:45, un grupo cada 15 minutos.' },
    { t: 'Examen final · Communication Techniques', asig: 'communication', desde: '2026-12-02', hora: '09:00', tipo: 'examen', peso: 60, nota: 'De 9:00 a 11:00. Aulas: Sala de Actos + 1.1 + 1.2. Vale el 60 % del bloque de Communication. Para aprobar: al menos un 4 en el bloque de Communication y en el otro bloque, y media ponderada (4 ECTS + 2 ECTS) de 5 o más.' },
    { t: 'Examen final · Business Organization', asig: 'business', desde: '2026-12-04', hora: '09:00', tipo: 'examen', peso: 40, nota: 'De 9:00 a 11:00. Aulas: Sala de Actos + 1.1 + 1.2. Vale el 40 % de la nota. Hay que sacar como mínimo un 5,0 en el examen para aprobar, aunque la media salga aprobada (Learning Plan).' },
    { t: 'Examen final · Français', asig: 'francais', desde: '2026-12-09', hora: '12:00', tipo: 'examen', peso: 60, nota: 'De 12:00 a 14:00. Grupo 3: Sala de Actos. Vale el 60 % del trimestre. Este examen no pide nota mínima; el examen final de la asignatura (al acabar el curso, 40 %) sí pide un 4. Hay que ir al 80 % de las clases del curso y al 60 % de cada trimestre, o la nota es un 0. Repaso que envió la profesora (mensaje del 29 nov): verbos, negación, preposiciones, posesivos (mon, ton, son), preguntas, femenino, frecuencia (parfois, souvent, rarement, jamais), familia, gustos (aimer, adorer, détester), estaciones y tiempo, y comprensión escrita.' },
    { t: 'Examen final · Mathematics', asig: 'mates', desde: '2026-12-11', hora: '09:00', tipo: 'examen', peso: 50, nota: 'De 9:00 a 11:00. Aulas: Sala de Actos + 1.1 + 1.2 + 2.2. Vale el 50 % de la nota (midterms 40 %, seminarios 10 %). Mínimo un 4 en el examen: si sacas menos, tu nota es la del examen. Con un 4 tendrías un 6,2.' },
    /* Periodos del calendario académico 2026-27 del grado (esci.upf.edu → Students → Academic calendar). Las horas de cada examen se publican después en Sigma. */
    { t: 'Recuperaciones del 1.er trimestre', asig: '', desde: '2027-01-07', hasta: '2027-01-09', tipo: 'examen', nota: 'Solo si suspendes algún final de diciembre. Las horas de cada examen salen en Sigma.' },
    { t: 'Exámenes finales del 2.º trimestre', asig: '', desde: '2027-03-30', hasta: '2027-04-07', tipo: 'examen', nota: 'Días de examen: 30 y 31 de marzo y 1, 2, 5, 6 y 7 de abril. Las horas de cada examen salen en Sigma.' },
    { t: 'Recuperaciones del 2.º trimestre', asig: '', desde: '2027-05-06', hasta: '2027-05-08', tipo: 'examen', nota: 'Solo si suspendes algún final del 2.º trimestre.' },
    { t: 'Exámenes finales del 3.er trimestre (junio)', asig: '', desde: '2027-06-17', hasta: '2027-06-28', tipo: 'examen', nota: 'Días de examen: 17, 18, 21, 22, 23 y 28 de junio (el 24 es festivo, Sant Joan, y el 25 no hay actividad). Las horas de cada examen salen en Sigma.' },
    { t: 'Recuperaciones del 3.er trimestre · último examen posible del curso', asig: '', desde: '2027-07-12', hasta: '2027-07-14', tipo: 'examen', nota: 'Solo si suspendes algún final de junio. El miércoles 14 de julio de 2027 es el último día de exámenes del curso.' }
  ],

  /* Horario de clases, leído de Sigma (Publicación horaria), grupo 3. Última clase: lunes 30 de noviembre. */
  horario: [
    { hora: '8:30 – 9:30', dias: [ { asig: 'mates', aula: 'Aula 2.2' }, { asig: 'mates', aula: 'Aula 2.2' }, { asig: 'mates', aula: 'Aula 2.2' }, { asig: 'communication', aula: 'Seminario 302 · Aula 5.2' }, null ] },
    { hora: '9:45 – 10:45', dias: [ { asig: 'business', aula: 'Aula 2.2' }, { asig: 'business', aula: 'Aula 2.2' }, { asig: 'business', aula: 'Aula 2.2' }, { asig: 'business', aula: 'Seminario 302 · 9:40–10:40 · Aula 5.3' }, null ] },
    { hora: '11:00 – 12:00', dias: [ { asig: 'communication', aula: 'Aula 2.2' }, { asig: 'communication', aula: 'Aula 2.2' }, null, { asig: 'mates', aula: 'Seminario 302 · 10:50–11:50 · Aula 5.2' }, null ] },
    { hora: '12:15 – 13:15', dias: [ { asig: 'francais', aula: 'Aula 3.4' }, { asig: 'francais', aula: 'Aula 3.4' }, { asig: 'francais', aula: 'Seminario 301 · Aula 3.4' }, null, null ] }
  ],

  /* Calificaciones. media: solo cuando el aula ya da una media calculada; si no, se calcula la media simple de lo calificado. */
  notas: [
    { asig: 'mates', media: 8.09, mediaTxt: 'Nota final estimada: evaluación continua (4,2 de 5) + 50 % del examen (7,77). Las notas de los finales te las dieron el 19 dic; aún no leídas del aula',
      items: [
        { n: 'Problem Set B', nota: 8.0 },
        { n: 'Problem Set F', nota: 9.0 },
        { n: 'Problem Set H', nota: 6.0 },
        { n: 'Examen parcial 1', nota: 9.5, det: 'P1 3,5 + P2 3,0 + P3 3,0' },
        { n: 'Examen parcial 2', nota: 7.33, det: 'Nota del test' },
        { n: 'Examen final', nota: 7.77, det: '50 % de la nota (mínimo 4: aprobado). Con la evaluación continua sale aprox. un 8,1 final' }
      ],
      pend: ['Problem Sets A, C, D, E, G e I'] },
    { asig: 'francais', media: 8.45, mediaTxt: 'Nota del 1.er trimestre: continua 3,35 de 4 (AulaESCI) + 60 % del examen (8,5)',
      items: [
        { n: 'Examen parcial 1', nota: 9.5, det: '10 % del trimestre 1' },
        { n: 'Examen parcial 2', nota: 8.0, det: '10 % del trimestre 1' },
        { n: 'Treball autònom', nota: 8.0, det: '10 % del trimestre 1' },
        { n: 'Participació i tasques', nota: 8.0, det: '10 % del trimestre 1' },
        { n: 'Examen trimestral', nota: 8.5, det: '60 % del trimestre: 3,35 + 0,6 × 8,5 = 8,45 de nota del trimestre' }
      ],
      pend: [] },
    { asig: 'business', media: 7.1, mediaTxt: 'Estimación: 60 % la media de las actividades (7,69) + 40 % el examen (6,2)',
      items: [
        { n: 'Seminar 2', nota: 6.5 },
        { n: 'Individual Reflection activity 1', nota: 9.3 },
        { n: 'Seminar Activity 3', nota: 7.5 },
        { n: 'Seminar 4', nota: 8.0 },
        { n: 'Seminar Activity 6', nota: 7.3, det: 'Revisada: antes era un 7,8' },
        { n: 'News article Presentation', nota: 7.2 },
        { n: 'Seminar Activity 7', nota: 8.8 },
        { n: 'Seminar Exam', nota: 8.5 },
        { n: 'Self-assessment', nota: 6.0, det: 'Class Participation' },
        { n: 'Class Discussion · 4 de noviembre', nota: 8.0 },
        { n: 'Final Project · documento', nota: 8.0, det: 'Fuerte en incentive conflicts y decisiones con incertidumbre; flojo en definir la estructura de Zara y en recomendaciones medibles' },
        { n: 'Final Project · presentación (PPT)', nota: 7.2 },
        { n: 'Final Exam', nota: 6.2, det: '40 % de la nota; pedía un 5 mínimo: aprobado. Final aprox. 7,1 (60 % la media del curso, 7,7)' }
      ],
      pend: [] },
    { asig: 'communication', media: 6.12, mediaTxt: 'Estimación del bloque de Communication: 40 % evaluación continua (6,90, AulaESCI) + 60 % examen (5,6)',
      items: [
        { n: 'Activity 1: Internship letter', nota: 6.5 },
        { n: 'Activity 2: Communicator analyses', nota: 6.0 },
        { n: 'Activity 3: Andy Coles 1', nota: 8.2 },
        { n: 'Activity 4: Essay', nota: 4.2, det: 'Descartada en el aula (peso 0 %): no cuenta en el 6,90' },
        { n: 'Final Presentations', nota: 6.0, det: 'AulaESCI la cuenta aparte, no entra en el 6,90' },
        { n: 'Final Exam', nota: 5.6, det: '60 % del bloque de Communication; supera el 4 mínimo' }
      ],
      pend: [] }
  ]
};
