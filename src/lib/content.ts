/** Price of the AI features, per person and month. Taskato itself is free. */
export const AI_PRICE = 20;

export const PLANS = {
  free: [
    'Tareas y citas para todo el equipo',
    'Apps para iPhone y Android, y la web',
    'Avisos en el móvil, por Telegram y por correo',
    'Aviso al responsable si algo se atasca',
    'Planes de acción, plantillas y tareas que se repiten',
    'Cartera de contactos e inmuebles',
    'Cumplimiento por oficina y por persona',
    'Importación por CSV y API',
  ],
  ai: [
    'Dictar tareas: de una nota de voz a la tarea lista para enviar',
    'Cerrar una tarea contando cómo ha ido',
    'Escribir o hablar al bot como a una persona',
  ],
} as const;

/** What the product page tells, grouped by the moment of the day it helps with. */
export const FEATURES: { id: string; title: string; lead: string; items: [string, string, boolean?][] }[] = [
  {
    id: 'encargar', title: 'Encargar', lead: 'Una frase basta. También vale escribir.',
    items: [
      ['Dictar', 'Di quién, qué y cuándo, como lo dirías por teléfono. Taskato reconoce a tu equipo, también por el apodo, y prepara la tarea.', true],
      ['Revisar antes de enviar', 'Ves lo que ha entendido y corriges lo que haga falta. Nadie recibe nada hasta que confirmas.'],
      ['Varias personas en una cita', 'Una enseña el piso y otra lleva las llaves. Cada una ve su parte y cómo van las demás.'],
      ['Plantillas y repeticiones', 'Lo que pides cada semana se crea con un toque, o solo.'],
      ['Planes de acción', 'Entra un inmueble, un comprador o se hace una visita, y empieza la secuencia de tareas que tú has elegido.'],
    ],
  },
  {
    id: 'hacer', title: 'Hacer', lead: 'Cada agente ve lo suyo, en orden.',
    items: [
      ['Hoy, atrasadas y próximas', 'Se abre la app y ya está. En el iPhone y en Android hay además un widget con el día.'],
      ['Aceptar, rechazar o aplazar', 'Si no puede, lo dice con un motivo o propone otro día, y el responsable decide en un toque.'],
      ['Llamar, escribir o ir', 'El contacto, la dirección y la ruta están dentro de la tarea.'],
      ['Comentarios y archivos', 'La nota simple, las fotos o el contrato, junto a la tarea a la que pertenecen.'],
      ['Contar cómo ha ido', 'Al terminar, se dice en voz alta. Queda el resultado y, si hace falta, la siguiente tarea.', true],
    ],
  },
  {
    id: 'seguir', title: 'Seguir', lead: 'Sin perseguir a nadie.',
    items: [
      ['Media hora antes', 'Un aviso en el móvil antes de cada cita.'],
      ['Si algo se atasca', 'Una tarea sin aceptar o pasada de hora llega al responsable, una sola vez y en horario de trabajo.'],
      ['El resumen de la mañana', 'A las ocho, lo de hoy y lo atrasado. Los lunes, la semana por correo.'],
      ['Cumplimiento por oficina', 'Dirección ve qué va bien y qué se retrasa, por oficina y por persona, semana a semana.'],
      ['Valorar el trabajo', 'El responsable puede dejar unas estrellas y una frase en las tareas hechas.'],
    ],
  },
  {
    id: 'conectar', title: 'Conectar', lead: 'Se suma a lo que ya usáis.',
    items: [
      ['Telegram', 'Las tareas llegan al chat con sus botones, y desde ahí se aceptan, se cierran y se encargan.'],
      ['Tu calendario', 'Las citas se añaden a Apple, Google u Outlook.'],
      ['CSV y API', 'Trae tareas de otro programa con un archivo, o conéctalo directamente.'],
      ['Claude y otros asistentes', 'Pídele a tu asistente que mire, cree o cierre tareas en Taskato, con tus mismos permisos.'],
      ['WhatsApp', 'Estamos preparándolo. Todavía no está disponible.'],
    ],
  },
];
