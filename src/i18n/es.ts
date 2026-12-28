// Spanish: the original texts. English and Italian have exactly the same shape.
import { AI_PRICE } from '../lib/price.ts';
const P = `${AI_PRICE} €`;

export const es = {
  mail: {
    subject: 'Quiero saber más de Taskato', help: 'Ayuda Taskato', ai: 'Quiero la IA de Taskato', iphone: 'Quiero la app para iPhone',
    body: 'Hola,\n\nMe gustaría ver Taskato con mi equipo.\n\nNombre:\nAgencia:\nCiudad y país:\nPersonas en el equipo:\n\nGracias.',
  },
  money: '{n} €',
  image: 'Una ciudad en miniatura por la mañana, con el texto «Dicho y hecho.»',
  pages: {
    home: { title: 'Taskato: tareas por voz para agencias inmobiliarias', desc: 'El responsable dicta, cada agente recibe su tarea y Taskato la sigue hasta que está hecha. Para agencias y redes inmobiliarias. Gratis para siempre.' },
    product: { title: 'Gestión de tareas para inmobiliarias', name: 'Producto', desc: 'Tareas dictadas, citas con ruta, avisos, planes de acción, cartera y cumplimiento por oficina: todo lo que hace Taskato para una agencia inmobiliaria.' },
    pricing: { title: `Precios: gratis para siempre, IA a ${P} al mes`, name: 'Precios', desc: `Taskato es gratis para siempre, para todo el equipo de tu inmobiliaria. Las funciones de inteligencia artificial cuestan ${P} al mes por persona.` },
    faq: { title: 'Preguntas frecuentes', name: 'Preguntas', desc: 'Cómo se empieza, qué es gratis, qué hace la inteligencia artificial, dónde funciona Taskato y qué pasa con los datos de tu inmobiliaria.' },
    security: { title: 'Seguridad y privacidad de tus datos', name: 'Seguridad', desc: 'Quién ve cada tarea, dónde se guardan los datos de tu inmobiliaria, cuánto dura una nota de voz y qué proveedores intervienen.' },
    contact: { title: 'Habla con nosotros y pide una demo', name: 'Contacto', desc: 'Cuéntanos cómo trabaja tu agencia inmobiliaria y te enseñamos Taskato con un equipo como el tuyo.' },
    about: { title: 'Sobre nosotros', name: 'Sobre nosotros', desc: 'Por qué existe Taskato: en una inmobiliaria los encargos se dan hablando. Quiénes somos y para quién lo hacemos.' },
    help: { title: 'Ayuda: entrar, instalar la app y dictar', name: 'Ayuda', desc: 'Cómo entrar en Taskato, instalar la app, probar la demo, dictar tareas, recibir avisos y eliminar tu cuenta.' },
    remove: { title: 'Eliminar tu cuenta', name: 'Eliminar tu cuenta', desc: 'Cómo pedir que eliminemos tu cuenta de Taskato, qué datos se borran y cuáles conserva tu agencia.' },
    notice: { title: 'Aviso legal (borrador)', name: 'Aviso legal', desc: 'Borrador de aviso legal. Requiere revisión jurídica.' },
    privacy: { title: 'Política de privacidad (borrador)', name: 'Privacidad', desc: 'Borrador de política de privacidad. Requiere revisión jurídica.' },
    cookies: { title: 'Política de cookies (borrador)', name: 'Cookies', desc: 'Borrador de política de cookies. Requiere revisión jurídica.' },
    terms: { title: 'Términos y condiciones (borrador)', name: 'Términos', desc: 'Borrador de términos y condiciones. Requiere revisión jurídica.' },
    app: { title: 'Privacidad de la app (borrador)', name: 'Privacidad de la app', desc: 'Qué datos usan las apps Taskato para iPhone y Android, para qué y con quién. Requiere revisión jurídica.' },
    thanks: { title: 'Mensaje recibido', name: 'Mensaje recibido', desc: 'Hemos recibido tu mensaje.' },
    error: { title: 'Mensaje no enviado', name: 'Mensaje no enviado', desc: 'No se ha podido enviar el mensaje.' },
    notfound: { title: 'Página no encontrada', name: 'Página no encontrada', desc: 'La página que buscas no existe.' },
  },
  chrome: {
    skip: 'Saltar al contenido', home: 'inicio', main: 'Principal', foot: 'Pie de página', menu: 'Menú', language: 'Idioma',
    login: 'Entrar', access: 'Pide acceso', accessFree: 'Pide acceso gratis', talk: 'Habla con nosotros', android: 'App para Android', cookies: 'Configurar cookies',
    /** Offered to visitors whose browser speaks this language. */
    offer: 'Taskato también está en español', close: 'Cerrar',
  },
  cta: { title: 'Pruébalo con tu equipo', lead: 'Pides acceso, te damos de alta y empiezas a repartir tareas. Gratis para siempre.' },

  home: {
    h1: ['Dicho', 'y hecho.'],
    lead: 'Taskato convierte lo que dictas en tareas para cada agente de tu inmobiliaria y las sigue hasta que están hechas.',
    day: 'Mira un día',
    pins: { office: 'Javier, en la oficina', goya: 'Triana 14', carlos: 'Carlos', wait: 'Sin aceptar', head: 'Marta, dirección', initials: ['JO', 'CR', 'AM', 'MG'] },
    say: {
      label: 'Encarga algo a tu equipo', who: 'Para', when: 'Cuándo', place: 'Dónde', ask: '¿Para quién es?',
      examples: [
        ['Una visita', 'Que Carlos enseñe mañana a las once el ático de Triana 14 a la familia Ortega'],
        ['Una llamada', 'Lupita, llama al señor Pérez hoy a las cinco para confirmar la oferta'],
        ['Unas fotos', 'Que Lucía haga el viernes las fotos del local de Vegueta'],
      ],
    },
    live: {
      say: 'Crear la tarea', check: 'Confirmar y enviar', sent: 'Encargar otra cosa', noWho: 'Falta elegir', noWhen: 'Sin fecha', noPlace: 'Sin dirección', knows: '{who} ya lo sabe',
      done: '{who} ya tiene la tarea. Es una prueba: aquí no se envía nada.',
      mic: 'Mueve la ciudad con tu voz', micOn: 'Habla: la ciudad te oye. No se graba. Parar', micOff: 'El micrófono no está disponible en este navegador',
    },
    accept: { h2: 'Carlos la acepta con un toque', p: 'Le llega al móvil o a Telegram, esté donde esté. Si no puede, lo dice y propone otra hora. Javier lo ve al momento.', now: 'ahora', task: 'Enseñar el ático de Triana 14 a la familia Ortega', from: 'Javier Ortega te la ha dado. Hoy, 11:00', no: 'Rechazar', yes: 'Aceptar' },
    remind: { h2: 'Media hora antes, el aviso', p: 'Con la dirección, la ruta y el teléfono del cliente. Carlos no tiene que buscar nada.', task: 'Triana 14, ático', from: 'Familia Ortega, dentro de 30 minutos', no: 'Llamar', yes: 'Cómo llegar' },
    tell: { h2: '«¿Qué tal la visita?»', p: 'Carlos lo cuenta de vuelta al coche. Taskato apunta el resultado y propone el siguiente paso.', quote: '«Les ha encantado. Quieren volver el sábado por la mañana con sus padres.»', done: 'Visita hecha', next: 'Lo siguiente', then: 'Segunda visita, sábado por la mañana' },
    stuck: { h2: 'Si algo se atasca, se sabe', p: 'Andrés no ha respondido en media hora. Javier recibe un solo aviso y se la da a otra persona sin llamar a nadie.', task: 'Pedir la nota simple de León y Castillo 120', wait: 'Andrés no la ha aceptado todavía', no: 'Recordárselo', yes: 'Dársela a otro' },
    network: { h2: 'Marta ve toda la red de un vistazo', p: 'Qué se ha hecho y qué se retrasa, por oficina y por persona. Sin pedir informes.', title: 'Tareas hechas a tiempo', offices: ['Madrid Centro', 'Tenerife Santa Cruz', 'Las Palmas Vegueta', 'Las Palmas Triana'], note: 'Personas y cifras de ejemplo.' },
    phones: {
      h2: 'Una app que nadie tiene que aprender', label: 'Pantallas de la app',
      now: 'Pruébala ahora en un móvil Android, sin cuenta: <a android>descárgala</a> y pulsa <strong>«Probar la demo»</strong>.',
      items: [
        ['Quien dirige una oficina', 'dicta y ve cómo va su equipo.', 'Pantalla de dictado de la app: «Te escucho…» y la onda de la voz.'],
        ['Cada agente', 'abre la app y ve su día en orden.', 'Pantalla de una agente: tareas atrasadas, de hoy y próximas.'],
        ['La dirección', 'sabe qué oficinas necesitan ayuda.', 'Pantalla de dirección: cumplimiento de toda la red y de cada oficina.'],
      ],
    },
    where: 'En el <strong>iPhone</strong>, en <strong>Android</strong> y en la <strong>web</strong>. Con avisos por <strong>Telegram</strong> y por <strong>correo</strong>, y las visitas en <strong>tu calendario</strong>. También te entiende <strong>Claude</strong>, si prefieres pedírselo a tu asistente.',
    all: 'Todo lo que hace Taskato',
    price: { h2: 'Gratis para siempre. La IA, solo para quien la use.', free: 'Para siempre. Tareas, citas, avisos, apps y cumplimiento por oficina.', ai: 'Con inteligencia artificial', aiText: 'Al mes por persona, IVA no incluido. Dictar tareas, cerrarlas hablando y un bot que te entiende.', more: 'Qué incluye cada cosa', offer: 'Taskato con IA', per: 'Al mes, por persona' },
    faq: { h2: 'Antes de empezar', all: 'Todas las preguntas' },
    dawn: 'Mañana, a las ocho, todos saben qué hacer.',
  },

  building: { label: 'Personas que usan la IA en un equipo de {n}', month: 'al mes', none: 'Nadie usa la IA. Todo el equipo, gratis.', all: 'Todo el equipo con IA.', one: '1 persona con IA. Las otras {rest}, gratis.', some: '{n} personas con IA. Las otras {rest}, gratis.', butOne: '{n} personas con IA. La otra, gratis.', value: '{n} con IA, {sum} euros al mes' },

  product: {
    h1: 'Del encargo al «ya está»', lead: `Todo lo que hace Taskato, en el orden en que lo necesitas. Lo marcado con IA cuesta ${P} al mes por persona; lo demás es gratis.`, ai: 'Con IA',
    give: {
      title: 'Encargar', lead: 'Una frase basta. También vale escribir.',
      items: [
        ['Dictar', 'Di quién, qué y cuándo, como lo dirías por teléfono. Taskato reconoce a tu equipo, también por el apodo, y prepara la tarea.'],
        ['Revisar antes de enviar', 'Ves lo que ha entendido y corriges lo que haga falta. Nadie recibe nada hasta que confirmas.'],
        ['Varias personas en una cita', 'Una enseña el piso y otra lleva las llaves. Cada una ve su parte y cómo van las demás.'],
        ['Plantillas y repeticiones', 'Lo que pides cada semana se crea con un toque, o solo.'],
        ['Planes de acción', 'Entra un inmueble, un comprador o se hace una visita, y empieza la secuencia de tareas que tú has elegido.'],
      ],
    },
    work: {
      title: 'Hacer', lead: 'Cada agente ve lo suyo, en orden.',
      items: [
        ['Hoy, atrasadas y próximas', 'Se abre la app y ya está. En el iPhone y en Android hay además un widget con el día.'],
        ['Aceptar, rechazar o aplazar', 'Si no puede, lo dice con un motivo o propone otro día, y el responsable decide en un toque.'],
        ['Llamar, escribir o ir', 'El contacto, la dirección y la ruta están dentro de la tarea.'],
        ['Comentarios y archivos', 'La nota simple, las fotos o el contrato, junto a la tarea a la que pertenecen.'],
        ['Contar cómo ha ido', 'Al terminar, se dice en voz alta. Queda el resultado y, si hace falta, la siguiente tarea.'],
      ],
    },
    follow: {
      title: 'Seguir', lead: 'Sin perseguir a nadie. Mueve el día y mira a quién avisa Taskato, y cuándo.',
      items: [
        ['Media hora antes', 'Un aviso en el móvil antes de cada cita.'],
        ['Si algo se atasca', 'Una tarea sin aceptar o pasada de hora llega al responsable, una sola vez y en horario de trabajo.'],
        ['El resumen de la mañana', 'A las ocho, lo de hoy y lo atrasado. Los lunes, la semana por correo.'],
        ['Cumplimiento por oficina', 'Dirección ve qué va bien y qué se retrasa, por oficina y por persona, semana a semana.'],
        ['Valorar el trabajo', 'El responsable puede dejar unas estrellas y una frase en las tareas hechas.'],
      ],
    },
    link: {
      title: 'Conectar', lead: 'Se suma a lo que ya usáis.',
      items: [
        ['Telegram', 'Las tareas llegan al chat con sus botones, y desde ahí se aceptan, se cierran y se encargan.'],
        ['Tu calendario', 'Las citas se añaden a Apple, Google u Outlook.'],
        ['CSV y API', 'Trae tareas de otro programa con un archivo, o conéctalo directamente.'],
        ['Claude y otros asistentes', 'Pídele a tu asistente que mire, cree o cierre tareas en Taskato, con tus mismos permisos.'],
        ['WhatsApp', 'Estamos preparándolo. Todavía no está disponible.'],
      ],
    },
    plan: {
      title: 'Y a veces, ni eso. Elige qué ha pasado en la agencia y mira qué se pone en marcha.', label: 'Qué ha pasado',
      items: [
        { when: 'Entra un inmueble', steps: [['Hoy', 'Hacer las fotos', 'Lucía'], ['Mañana', 'Pedir la nota simple', 'Andrés'], ['En 2 días', 'Publicar el anuncio', 'Lucía'], ['En 7 días', 'Contarle al propietario cómo va', 'Carlos']] },
        { when: 'Entra un comprador', steps: [['Hoy', 'Llamarle y entender qué busca', 'Carlos'], ['Mañana', 'Enviarle tres pisos que encajen', 'Carlos'], ['En 3 días', 'Proponerle la primera visita', 'Guadalupe']] },
        { when: 'Se hace una visita', steps: [['Hoy', 'Preguntar qué les ha parecido', 'Carlos'], ['Mañana', 'Contárselo al propietario', 'Carlos'], ['En 4 días', 'Proponer una segunda visita', 'Guadalupe']] },
      ],
    },
    today: ['Recoger las llaves de León y Castillo 120', 'Enseñar el ático de Triana 14', 'Llamar al señor Pérez por la oferta', 'Llevar el contrato a la notaría'],
    left: { all: 'El día de Guadalupe: {n} tareas', some: 'Quedan {n}', one: 'Queda una', none: 'Ya está.' },
    hour: 'Hora del día',
    news: [
      ['Todavía es pronto', 'Hasta las ocho, nada.'],
      ['A Guadalupe', 'Hoy tienes 4 tareas. La primera, a las 9:30.'],
      ['A Javier', 'Carlos ha aceptado: enseñar el ático de Triana 14.'],
      ['A Carlos', 'En media hora, Triana 14. Aquí tienes la ruta.'],
      ['A Carlos', '¿Qué tal ha ido la visita?'],
      ['A Javier', 'Andrés no ha aceptado todavía la nota simple. ¿Se la das a otra persona?'],
      ['A nadie', 'Los avisos de retraso esperan a mañana.'],
    ],
    chat: {
      title: 'Así llega una tarea a Telegram. Contesta tú por Carlos.', task: 'Enseñar el ático de Triana 14', info: ['A la familia Ortega. Mañana a las 11:00.', 'Te la ha dado Javier.'],
      keys: [['Aceptar', 'Hecho. Te aviso media hora antes, con la ruta.'], ['Rechazar', 'Vale. ¿Cuál es el motivo? Se lo digo a Javier para que busque a otra persona.'], ['Otro día', '¿Qué día te viene bien? Se lo propongo a Javier.']],
    },
    end: 'Mañana, el primer encargo',
  },

  pricing: {
    h1: 'Gratis para siempre', lead: 'Taskato no cuesta nada. Si alguien quiere usar la inteligencia artificial, se paga solo por esa persona.',
    month: 'al mes', slider: '¿Cuántas personas usarán la IA? Enciende la ciudad.',
    live: { none: 'Nadie usa la IA. Todo el equipo, gratis.', one: 'Una persona con IA. El resto del equipo, gratis.', some: '{n} personas con IA. El resto del equipo, gratis.', value: 'Personas: {n}. {sum} euros al mes' },
    freeTitle: 'Todo esto cuesta 0 €', freeLead: 'Para todo el equipo, sin fecha de fin y sin tarjeta.',
    free: ['Tareas y citas para todo el equipo', 'Apps para iPhone y Android, y la web', 'Avisos en el móvil, por Telegram y por correo', 'Aviso al responsable si algo se atasca', 'Planes de acción, plantillas y tareas que se repiten', 'Cartera de contactos e inmuebles', 'Cumplimiento por oficina y por persona', 'Importación por CSV y API'],
    aiTitle: `Con IA, ${P} al mes por persona`, aiLead: 'Quien da muchas tareas al día la nota enseguida. Quien solo las recibe no la necesita. Tú decides para quién. Los 10 primeros usos de cada mes son gratis para cada persona.', without: 'Gratis', with: 'Con IA',
    pairs: [
      ['Dar una tarea', 'Rellenas un formulario corto.', 'Lo dices. La tarea se escribe sola.'],
      ['Cerrarla', 'La marcas como hecha.', 'Cuentas cómo ha ido y queda el resultado, con lo siguiente que hay que hacer.'],
      ['En Telegram', 'Respondes con los botones.', 'Escribes o hablas, como a una persona.'],
    ],
    write: 'Escríbenos para activarla', small: 'Todavía no se puede contratar en línea. Los precios no incluyen el IVA.', about: 'Sobre el precio', end: 'Empieza por lo gratis',
  },

  faq: {
    h1: '¿Qué quieres saber?', lead: 'En los tejados ya hay quien pregunta. Toca una duda o escribe la tuya.', label: 'Tu pregunta', placeholder: '¿Cuánto cuesta?', ask: 'Preguntar',
    all: 'Todas las respuestas', missing: '¿Falta la tuya? <a contact>Escríbenos</a> y te contesta una persona.', none: 'Esa no la tenemos escrita', noneText: '<a contact>Pregúntanosla</a> y te contesta una persona.',
    topics: { start: 'Empezar', price: 'Precio', day: 'El día a día', data: 'Tus datos' },
    /** `k`: other words people use for the same question. */
    items: {
      free: { k: 'precio cuesta coste pagar gratuito tarifa', q: '¿De verdad es gratis para siempre?', a: 'Sí. Tareas, citas, avisos, apps, cartera y cumplimiento por oficina son gratis, sin fecha de fin. Solo se paga la inteligencia artificial, y solo por quien la usa.' },
      ai: { k: 'ia dictar precio 20 euros', q: '¿Qué incluye la parte de inteligencia artificial?', a: `Dictar tareas, cerrarlas contando cómo ha ido y hablar con el bot con tus palabras. Cuesta ${P} al mes por persona, IVA no incluido. Los 10 primeros usos de cada mes son gratis para cada persona. Sin ella, las tareas se escriben en un formulario corto y todo lo demás funciona igual.` },
      buy: { k: 'ia contratar comprar pagar', q: '¿Cómo activo la inteligencia artificial?', a: 'Escríbenos y lo vemos contigo. Todavía no se puede contratar en línea.' },
      start: { k: 'registro alta acceso crear cuenta entrar probar demo', q: '¿Cómo empiezo?', a: 'Pide acceso con el nombre de tu agencia y tu correo. Revisamos la solicitud y te llega un correo para entrar como responsable. Desde ahí invitas a tu equipo.' },
      wrong: { k: 'error equivoca corregir dictado fallo', q: '¿Y si entiende mal lo que digo?', a: 'Antes de enviar ves la tarea con la persona, la fecha y el lugar, y corriges lo que haga falta. Si falta algo, lo pregunta. Nadie recibe nada hasta que confirmas.' },
      install: { k: 'descargar aplicacion instalacion telegram', q: '¿Mis agentes tienen que instalar algo?', a: 'No es obligatorio. Pueden usar la app, la web o recibir y cerrar sus tareas desde Telegram.' },
      phones: { k: 'ios apple movil telefono descargar tablet ipad ordenador', q: '¿Funciona en iPhone y en Android?', a: 'Sí, y también en la web. La app de Android se descarga desde esta página. La de iPhone está en fase de pruebas: te invitamos al darte acceso.' },
      whatsapp: { k: 'wasap whatsapp mensajes', q: '¿Y WhatsApp?', a: 'Estamos preparándolo. Hoy los avisos llegan al móvil, a Telegram y al correo.' },
      crm: { k: 'inmovilla easybroker wasi importar excel integrar programa', q: '¿Sustituye a mi CRM?', a: 'No. Taskato reparte y sigue el trabajo del equipo. Puedes traer tareas de otros programas con un archivo CSV o por API.' },
      who: { k: 'privacidad permisos jefe ver seguridad', q: '¿Quién ve mis tareas?', a: 'Tú, quien te las ha dado y los responsables que están por encima en el organigrama. Un responsable ve sus oficinas; un agente, solo lo suyo y las citas que comparte.' },
      voice: { k: 'audio grabacion voz privacidad borrar guardar', q: '¿Qué pasa con las notas de voz?', a: 'El audio se borra solo a los 30 días. Se transcribe, y el texto pasa a un modelo de lenguaje que prepara la tarea; el audio nunca llega a ese modelo.' },
      langs: { k: 'idioma ingles italiano catalan lengua', q: '¿En qué idiomas está?', a: 'La app está en español, inglés e italiano, y cada persona elige el suyo.' },
      us: { k: 'empresa contacto soporte dokuz telefono hablar', q: '¿Quién está detrás?', a: 'DOKUZ AI FZCO. Escríbenos a gert@dokuz.ai y te contesta una persona.' },
    },
  },

  security: {
    h1: 'Cada uno ve lo suyo', lead: 'Los nombres, teléfonos y direcciones de tus clientes son delicados. La base de datos solo entrega a cada persona lo que le toca.', as: 'Mira la ciudad como',
    roles: [['Agente', 'Carlos ve sus tareas y las citas que comparte. Las de los demás, no.'], ['Responsable', 'Javier ve lo de su oficina. Lo que pasa en otra, no.'], ['Dirección', 'Marta ve todas las oficinas de la red.']],
    tasks: ['Enseñar el ático', 'Recoger las llaves', 'Fotos del local', 'Llamar a un propietario', 'Preparar el contrato', 'Nota simple', 'Publicar un anuncio', 'Firma en notaría', 'Primera visita'],
    audio: { h2: 'El audio se borra a los 30 días', lead: 'Solo, sin que lo pida nadie. La transcripción se queda con la tarea.', label: 'La nota de voz se desvanece en 30 días; el texto permanece.', days: ['Hoy', 'Día 15', 'Día 30'] },
    way: {
      h2: 'El camino de una nota de voz', lead: 'Si nadie dicta ni habla con el bot, no interviene ningún modelo.',
      items: [
        ['Tu voz', 'Sale de tu móvil hacia un servicio de transcripción, en Estados Unidos.'],
        ['Solo el texto', 'Lo lee un modelo de lenguaje, Claude de Anthropic o Gemini de Google, según elija tu agencia. También en Estados Unidos. El audio nunca le llega.'],
        ['Tu visto bueno', 'Revisas la tarea. Hasta que confirmas, nadie recibe nada.'],
        ['Fráncfort', 'La base de datos, el inicio de sesión y los archivos están en Europa.'],
      ],
    },
    also: { h2: 'También', items: [['Todo queda anotado', 'Quién creó, cambió, aceptó o cerró cada tarea, con su hora.'], ['Sin contraseñas', 'Se entra con un código que llega al correo de trabajo, y solo si la agencia te ha invitado.']] },
    lack: { h2: 'Lo que nos falta', items: [['Certificaciones', 'Hoy no tenemos ISO 27001 ni SOC 2.'], ['Textos legales definitivos', 'Son borradores pendientes de revisión jurídica. DOKUZ AI FZCO es una sociedad de los Emiratos Árabes Unidos, y eso también se está revisando.']] },
    more: 'La lista de proveedores y los plazos están en la <a app>privacidad de la app</a>. Si tu agencia necesita algo más, <a contact>pregúntanos</a>.',
  },

  about: {
    h1: 'En una agencia, los encargos se dan hablando', lead: 'Taskato nace de ahí: que la herramienta se adapte a esa costumbre, y no al revés.',
    heard: ['«¿Quién tiene las llaves de Triana?»', '«Lupita, llama tú al señor Pérez»', '«Que alguien haga las fotos mañana»', '«¿Se pidió la nota simple?»'],
    big: ['Una visita, unas llaves, una <strong>nota simple</strong>. En una inmobiliaria casi todo se pide <strong>de pasada</strong>, de camino a otra cosa. Y lo que se pide de pasada <strong>se olvida</strong>.', 'Por eso Taskato escucha, lo apunta, se lo da a quien toca y <strong>no lo suelta hasta que está hecho</strong>.'],
    whom: ['Para quién', 'Inmobiliarias de España, Italia y América Latina, con varias oficinas y personas que casi nunca están delante de un ordenador.'],
    we: ['Quiénes somos', 'DOKUZ AI FZCO, una sociedad registrada en la zona libre de IFZA, en Dubái (Emiratos Árabes Unidos). Hacemos software con inteligencia artificial.', 'Los datos de la sociedad están en el <a notice>aviso legal</a>.'],
    end: ['Te contestamos nosotros', 'Damos acceso a las agencias una a una. Pídelo o cuéntanos cómo trabajáis.'],
  },

  contact: {
    h1: 'Encárganos algo', lead: 'Cuéntanos cómo trabaja tu agencia y te enseñamos Taskato con un equipo como el tuyo.', direct: '¿Ya lo tienes claro? <a access>Pide acceso gratis</a>', card: 'Nuestra próxima tarea',
    live: { answer: 'Contestarte', answerTo: 'Contestar a {name}', from: ', de {company}', team: '{n} personas', crm: 'usan {crm}', soon: 'En uno o dos días laborables', quote: '«{text}»' },
  },
  form: {
    name: 'Nombre y apellidos', email: 'Correo electrónico', company: 'Agencia', country: 'País', choose: 'Elige…', team: 'Personas en el equipo', levels: 'Niveles en el organigrama', crm: 'CRM que usáis', crmHint: 'p. ej. Inmovilla, EasyBroker, Wasi…', channel: 'Canal preferido', more: 'Añadir más detalles (opcional)', message: '¿Algo más que debamos saber?',
    waitlist: 'Quiero recibir novedades de Taskato por correo. Es opcional y puedo darme de baja cuando quiera.',
    privacy: 'He leído la <a privacy>política de privacidad</a> y acepto que DOKUZ AI FZCO trate mis datos para responder a esta solicitud.',
    send: 'Enviar mensaje', mail: '¿Prefieres el correo? <a mail>Escríbenos a gert@dokuz.ai</a>.',
    live: {
      sending: 'Enviando…', rate: 'Has enviado varios mensajes seguidos. Espera unos minutos o escríbenos por correo.', send: 'No hemos podido enviar tu mensaje ahora mismo. Inténtalo de nuevo en unos minutos o escríbenos por correo.', invalid: 'Revisa los campos marcados.', net: 'Sin conexión. Comprueba tu red e inténtalo de nuevo.',
    },
  },
  thanks: { title: 'Lo tenemos', lead: 'Te hemos enviado una confirmación por correo. Te respondemos en uno o dos días laborables.', pin: 'Tu mensaje', back: 'Volver al inicio' },
  error: { title: 'Tu mensaje no se ha enviado', lead: 'Puede faltar el nombre, el correo, el país o la casilla de privacidad. También ocurre al enviar varias veces seguidas.', back: 'Volver al formulario', write: 'Escribir a gert@dokuz.ai' },
  notfound: { title: 'En esta dirección no vive nadie', lead: 'Puede que el enlace esté mal o que la página se haya mudado.', pin: 'Aquí tampoco', back: 'Volver al inicio', ask: 'Preguntar' },

  help: {
    h1: '¿Te echamos una mano?', lead: 'Lo esencial para empezar. Si algo no funciona, <a mail>escríbenos</a>.', label: 'Temas de ayuda',
    topics: [
      { id: 'entrar', short: 'Entrar', title: 'Entrar', text: ['Necesitas una invitación de tu agencia. Escribe tu correo de trabajo en la app o en <a login>la web</a>: te llega un correo con un <strong>código de 6 cifras</strong> y un enlace. El código caduca en una hora.', '¿No te llega? Mira en la carpeta de spam y comprueba que es el mismo correo con el que te invitaron. Si sigue sin llegar, pide a tu responsable que te vuelva a invitar.', '¿Tu agencia todavía no usa Taskato? <a access>Pide acceso</a>.'] },
      { id: 'instalar', short: 'Instalar la app', title: 'Instalar la app', text: ['<strong>Android:</strong> <a android>descarga la app</a> y ábrela. El móvil te pedirá permiso para instalarla desde el navegador.', '<strong>iPhone:</strong> la app está en fase de pruebas. <a iphone>Escríbenos</a> y te enviamos la invitación.'] },
      { id: 'demo', short: 'Probar sin cuenta', title: 'Probar sin cuenta', text: ['En la pantalla de inicio de la app pulsa <strong>«Probar la demo»</strong> y elige una persona de ejemplo. Los datos son inventados y nada sale del teléfono.'] },
      { id: 'dictar', short: 'Dictar una tarea', title: 'Dictar una tarea', text: ['Si llevas un equipo, pulsa <strong>«Dictar una tarea»</strong>, di quién, qué y cuándo, revisa la tarjeta y pulsa <strong>«Confirmar y enviar»</strong>. Hasta que confirmas, no se envía nada.'] },
      { id: 'avisos', short: 'Avisos', title: 'Avisos', text: ['Llegan al móvil si tienes la app y has aceptado las notificaciones. En <strong>Ajustes</strong> puedes conectar Telegram y elegir si los quieres también por correo.'] },
      { id: 'cuenta', short: 'Eliminar tu cuenta', title: 'Eliminar tu cuenta', text: ['En la app, abre <strong>Ajustes</strong> y pulsa <strong>Eliminar mi cuenta</strong>. Aquí tienes <a remove>qué se borra y qué se conserva</a>.'] },
    ],
    spokenLabel: 'Ejemplo: que Lupita enseñe mañana a las once el ático de Triana 14',
    spoken: '«Que <b>Lupita<small>quién</small></b> <b>enseñe<small>qué</small></b> <b>mañana a las once<small>cuándo</small></b> <b>el ático de Triana 14<small>dónde</small></b>»',
    still: '¿Sigue sin funcionar?', write: 'Escríbenos a <a mail>gert@dokuz.ai</a>. Respondemos en días laborables.', app: 'Privacidad de la app',
  },

  cookies: {
    text: 'Usamos cookies de analítica (Google Analytics) para saber cuántas personas visitan la web y qué páginas les interesan. Solo se activan si las aceptas. Más información en la <a cookies>política de cookies</a>.',
    technical: '<strong>Técnicas</strong> (siempre activas): recuerdan tu elección sobre cookies.', analytics: '<strong>Analítica</strong>: Google Analytics 4, estadísticas de uso anónimas y agregadas.',
    reject: 'Rechazar', set: 'Configurar', save: 'Guardar selección', accept: 'Aceptar',
  },
  draft: '<strong>BORRADOR: plantilla pendiente de revisión jurídica.</strong> Este texto es un modelo de partida, no asesoramiento legal ni un documento vinculante. Los campos entre corchetes <code>[PENDIENTE: …]</code> deben completarse y todo el contenido debe ser revisado por un abogado antes de publicar el servicio.',
};
export type Dict = typeof es;
