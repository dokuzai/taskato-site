// The words of each trade. The holiday flats are in text.ts; here is what changes for the others, and only that.
import type { ProLang, Trade } from './routes.ts';
import type { ProText } from './text.ts';

type Hours = ProText['hours'];
type Row = Hours[0]['card']['rows'][number];
type Line = NonNullable<Hours[0]['page']>['lines'][number];
type Words = {
  title: string; desc: string; head: [string, string]; lead: string;
  /** The three jobs that move together, and what is said of them. */
  plan: [title: string, move: string, out: string, clean: string, prep: string, arrive: string, early: string, exact: string, late: string, both: string];
  /** What each state of a place is called: in use, waiting, at work, ready; and the same in the label over it. */
  counts: [g: string, o: string, c: string, r: string]; tips: [g: string, o: string, c: string, r: string];
  /** The name of each place, or one with its number. */
  place: string[]; first: string;
  h0: [title: string, text: string, card: string, rows: Row[]];
  h1: [title: string, text: string, card: string];
  h2: [title: string, text: string, quote: string, row: Row];
  h3: [title: string, text: string, card: string, rows: Row[]];
  h4: [text: string, lines: [Line, Line, Line, Line]];
  h5: [title: string, text: string, done: string];
  all: string; end: [string, string]; contact: [h1: string, lead: string, crm: string, crmHint: string, message: string];
};
type Others = Exclude<Trade, 'rentals'>;
/** The hours of the chapters, the same in every language. */
const TIMES: Record<Others, [string, string, string, string, string, string]> = {
  hotel: ['8:10', '11:20', '12:40', '15:10', '18:40', '22:00'], restaurant: ['8:10', '11:00', '12:15', '13:15', '17:30', '22:00'],
  cleaning: ['8:20', '12:00', '16:15', '18:10', '18:50', '22:00'], building: ['8:10', '11:15', '12:40', '15:20', '17:45', '22:00'], service: ['8:10', '12:20', '13:35', '15:30', '18:30', '22:00'],
};
const MONDAY: Trade[] = ['cleaning', 'building', 'service'];

type Common = {
  nav: string; title: string; see: string; card: string; tomorrow: string; soon: string; note: string; morning: string; screens: string; state: string; trying: string[]; doing: string[]; done: string; left: string;
  price: Pick<ProText['price'], 'h2' | 'lead' | 'label' | 'free' | 'paid' | 'bigNote'>; faq: [string, string][]; company: string;
};
const COMMON: Record<ProLang, Common> = {
  es: {
    nav: 'Un lunes', title: 'Mueve el lunes', see: 'Mira un lunes', card: 'Lunes', tomorrow: 'Para el martes', soon: 'En preparación. Buscamos los primeros negocios.', note: 'Personas y lugares de ejemplo.', morning: 'La mañana de Marco', done: 'Hechas', left: 'Para mañana',
    screens: 'Pantallas de la versión en pruebas, aquí con el ejemplo de unos apartamentos, los primeros que la prueban. En la tuya verás los datos de tu oficio. Es una web: se abre en el móvil, sin instalar nada.',
    state: 'Taskato Pro todavía no está abierto a todo el mundo. Empezamos por el alojamiento; con los demás oficios aún no lo hemos usado con clientes de verdad.',
    trying: ['Dictado en griego y albanés'], doing: ['App para Android'],
    price: { h2: 'Un precio por negocio, no por persona', lead: 'Todo el equipo entra en el mismo precio, también quien dirige. Aún no se paga desde aquí: abrimos negocio a negocio, y se empieza escribiéndonos.', label: 'Personas en el equipo', free: 'Hasta {people} personas, con {ai} usos de la IA al mes cada una.', paid: 'Hasta {people} personas. Con {ai} usos de la IA al mes para todo el equipo.', bigNote: 'Más de {people} personas, o una app solo con tu marca: te hacemos un presupuesto.' },
    faq: [
      ['¿Puedo usarlo ya?', 'Todavía no por tu cuenta. Lo abrimos negocio a negocio, empezando por quien lleva apartamentos turísticos. Escríbenos y te decimos cuándo le toca al tuyo.'],
      ['¿Cuánto cuesta?', 'Hasta 5 personas, nada. Hasta 10, 49 € al mes para todo el negocio; hasta 30, 99 €. IVA no incluido. Hay 30 días de prueba sin tarjeta y, si pagas el año, dos meses de regalo. Aún no se paga desde la web: escríbenos y empezamos contigo.'],
      ['¿Tengo que cambiar los programas que uso?', 'No. Taskato Pro no toca cajas, facturas ni pagos. Se ocupa del trabajo de las personas: quién hace qué, dónde y a qué hora.'],
      ['¿Puedo cambiar los datos de cada tarea?', 'Sí. Cada oficio trae los suyos, y quien dirige añade, quita o cambia el nombre de los que quiera.'],
      ['Mi equipo, ¿necesita un ordenador?', 'No, le basta el móvil. Cada uno ve sus tareas del día y las cierra con un toque.'],
    ], company: 'Negocio o empresa',
  },
  en: {
    nav: 'One Monday', title: 'Drag the Monday', see: 'Watch a Monday', card: 'Monday', tomorrow: 'For Tuesday', soon: 'In the making. We’re looking for the first businesses.', note: 'People and places are examples.', morning: 'Mark’s morning', done: 'Done', left: 'For tomorrow',
    screens: 'Screens from the version being tested, here with holiday flats, the first to try it. In yours you’ll see the details of your own trade. It’s a website: it opens on the phone, with nothing to install.',
    state: 'Taskato Pro isn’t open to everyone yet. We’re starting with hospitality; we haven’t used it with real customers in other trades yet.',
    trying: ['Dictation in Greek and Albanian'], doing: ['Android app'],
    price: { h2: 'One price for the business, not for each person', lead: 'The whole team comes under the same price, whoever runs it included. You can’t pay here yet: we’re opening one business at a time, and it starts with a message.', label: 'People on the team', free: 'Up to {people} people, with {ai} uses of AI a month each.', paid: 'Up to {people} people. With {ai} uses of AI a month for the whole team.', bigNote: 'More than {people} people, or an app under your brand alone: we’ll send you a quote.' },
    faq: [
      ['Can I use it now?', 'Not on your own yet. We’re opening it one business at a time, starting with people who run holiday homes. Write to us and we’ll tell you when it’s your turn.'],
      ['How much does it cost?', 'Up to 5 people, nothing. Up to 10, €49 a month for the whole business; up to 30, €99. VAT not included. There’s a 30-day trial with no card, and two months are on us if you pay for the year. You can’t pay on the website yet: write to us and we’ll get you started.'],
      ['Do I have to change the software I use?', 'No. Taskato Pro doesn’t touch tills, invoices or payments. It looks after people’s work: who does what, where and when.'],
      ['Can I change the details on each task?', 'Yes. Each trade comes with its own, and whoever runs the place adds, removes or renames them.'],
      ['Does my team need a computer?', 'No, a phone is enough. Everyone sees their tasks for the day and closes them with a tap.'],
    ], company: 'Business or company',
  },
  it: {
    nav: 'Un lunedì', title: 'Trascina il lunedì', see: 'Guarda un lunedì', card: 'Lunedì', tomorrow: 'Per martedì', soon: 'In preparazione. Cerchiamo le prime aziende.', note: 'Persone e luoghi di esempio.', morning: 'La mattina di Marco', done: 'Fatte', left: 'Per domani',
    screens: 'Schermate della versione in prova, qui con l’esempio di alcuni appartamenti, i primi a provarla. Nella tua vedrai i dati del tuo mestiere. È un sito: si apre dal telefono, senza installare nulla.',
    state: 'Taskato Pro non è ancora aperto a tutti. Cominciamo dall’ospitalità; negli altri mestieri non l’abbiamo ancora usato con clienti veri.',
    trying: ['Dettatura in greco e albanese'], doing: ['App per Android'],
    price: { h2: 'Un prezzo per azienda, non a persona', lead: 'Tutto il team rientra nello stesso prezzo, compreso chi dirige. Da qui non si paga ancora: apriamo un’azienda alla volta, e si comincia scrivendoci.', label: 'Persone nel team', free: 'Fino a {people} persone, con {ai} usi dell’IA al mese ciascuna.', paid: 'Fino a {people} persone. Con {ai} usi dell’IA al mese per tutto il team.', bigNote: 'Più di {people} persone, o un’app solo con il tuo marchio: ti facciamo un preventivo.' },
    faq: [
      ['Posso già usarlo?', 'Non ancora da solo. Lo apriamo un’azienda alla volta, a partire da chi gestisce case vacanza. Scrivici e ti diciamo quando tocca alla tua.'],
      ['Quanto costa?', 'Fino a 5 persone, niente. Fino a 10, 49 € al mese per tutta l’azienda; fino a 30, 99 €. IVA esclusa. Ci sono 30 giorni di prova senza carta e, se paghi l’anno, due mesi in regalo. Dal sito non si paga ancora: scrivici e cominciamo insieme.'],
      ['Devo cambiare i programmi che uso?', 'No. Taskato Pro non tocca casse, fatture né pagamenti. Si occupa del lavoro delle persone: chi fa cosa, dove e a che ora.'],
      ['Posso cambiare i dati di ogni attività?', 'Sì. Ogni mestiere porta i suoi, e chi dirige aggiunge, toglie o rinomina quelli che vuole.'],
      ['Il mio team ha bisogno di un computer?', 'No, basta il telefono. Ognuno vede le sue attività del giorno e le chiude con un tocco.'],
    ], company: 'Attività o azienda',
  },
};

const ROOMS = ['101', '102', '103', '104', '201', '202', '203', '204', '301', '302', '303', '304'];
const WORDS: Record<ProLang, Record<Others, Words>> = {
  es: {
    hotel: {
      title: 'Taskato Pro para hoteles: pisos y recepción a una', desc: 'Para hoteles: cada salida, habitación y llegada tiene su hora y su persona. Si un huésped sale más tarde, pisos y recepción lo saben a la vez.',
      head: ['Parten a las 11.', 'Llegan a las 15.'], lead: 'En medio: pisos, mantenimiento y recepción. Taskato Pro le da cada trabajo a la persona adecuada y lo mueve todo a la vez cuando cambia la hora.',
      plan: ['¿Piden salir más tarde?', 'Mueve la hora de salida', 'Salida', 'Habitación', 'Repaso y llaves', 'Llegan', 'Lista a las {t}, {n} minutos antes de la llegada.', 'Lista a las {t}, justo a tiempo.', 'Lista a las {t}: los huéspedes esperarían {n} minutos.', 'Ni entre dos: lista a las {t}. Mejor avisar en recepción.'],
      counts: ['ocupadas', 'salen hoy', 'en limpieza', 'listas'], tips: ['Ocupada', 'Salen a las {t}', '{who} la prepara. Lista a las {t}', 'Lista. Llegan a las {t}'], place: ROOMS, first: 'Hotel del Puerto',
      h0: ['Cada planta sabe lo suyo', 'Cuatro habitaciones que se vacían y se llenan hoy. Mientras Marco sirve los desayunos, cada trabajo ya tiene una hora y un nombre.', '', [['Desayunos', '8:00'], ['Recepción', '10:30'], ['Bienvenida, 102', '15:00']]],
      h1: ['Si salen tarde, pisos ya lo sabe', 'En la 204 han pedido salir más tarde. Mueve la salida: la habitación y el repaso van detrás.', 'Habitación 204'],
      h2: ['«El grifo gotea»', 'Elena es la gobernanta, y hoy también hace habitaciones. Ve el grifo de la 303, lo dice en voz alta y sigue. A Marco le llega abajo.', '«En la 303 gotea el grifo del baño, que pase Marco antes de las tres»', ['Arreglar el grifo, 303', 'Marco, 14:00', 'done']],
      h3: ['Recepción no tiene que llamar', 'Cuántos son, qué han pedido y si la habitación está lista: está dentro de la tarea, no en una llamada a pisos.', 'Check-in, 204', [['Huésped', 'Familia Ortega'], ['Departamento', 'Recepción'], ['Recibe', 'Marco']]],
      h4: ['Elena apunta en su cuaderno mientras hace la ronda. Le hace una foto a la página, y cada línea se convierte en una tarea que revisa antes de enviarla.', [['102 bombilla del baño, Marco', 'Cambiar la bombilla, 102', 'Marco'], ['201 cuna a las 16, Julia', 'Llevar la cuna, 201', 'Julia, 16:00'], ['contar toallas, Sara', 'Contar las toallas', 'Sara'], ['pedir champú', 'Pedir champú', '¿Quién?', 'ask']]],
      h5: ['Todas las luces encendidas', 'Elena sube a la terraza y mira el día en un minuto: qué habitaciones se han hecho, quién las ha hecho y qué queda para mañana.', '16'],
      all: 'En un hotel pequeño, quien está en recepción también <strong>sirve el desayuno</strong>. Y la gobernanta, si hace falta, <strong>hace habitaciones</strong>. Taskato Pro no te obliga a elegir: quien dirige lo ve todo y <strong>tiene sus tareas, como los demás</strong>.',
      end: ['El próximo sábado, sin llamadas a pisos', 'Cuéntanos cuántas habitaciones tienes. Te lo enseñamos con las tuyas.'], contact: ['¿Cuántas habitaciones tienes?', 'Cuéntanos cómo es un día de entradas y salidas y te enseñamos Taskato Pro con tus horarios.', 'Programa del hotel', 'el que uses, o ninguno', '¿Cuántas habitaciones y plantas, y qué se os complica más?'],
    },
    restaurant: {
      title: 'Taskato Pro para restaurantes: cocina y sala a una', desc: 'Para restaurantes y pizzerías: proveedores, cocina y mesas con su hora y su persona. Si el pescado llega tarde, lo demás se mueve con él.',
      head: ['Comidas a las 13.', 'Cenas a las 20.'], lead: 'En medio: proveedores, cocina y sala. Taskato Pro le da cada trabajo a la persona adecuada y lo mueve todo a la vez cuando cambia la hora.',
      plan: ['¿El pescado llega tarde?', 'Mueve la hora de la entrega', 'Entrega', 'Cocina', 'Mesas', 'Se abre', 'Todo listo a las {t}, {n} minutos antes de abrir.', 'Todo listo a las {t}, justo a tiempo.', 'Todo listo a las {t}: los clientes esperarían {n} minutos.', 'Ni entre dos: todo listo a las {t}. Mejor cambiar el plato del día.'],
      counts: ['con clientes', 'por montar', 'montándose', 'listas'], tips: ['Con clientes', 'Se monta a las {t}', '{who} la monta. Lista a las {t}', 'Lista. Llegan a las {t}'], place: ['Mesa {n}'], first: 'Casa Marina',
      h0: ['Cada uno sabe lo suyo', 'Doce mesas y dos servicios. Mientras Marco enciende los hornos, cada trabajo del día ya tiene una hora y un nombre.', '', [['Encender los hornos', '8:00'], ['Recibir el pescado', '10:30'], ['Montar la mesa 12', '12:45']]],
      h1: ['Primero el pescado, luego las mesas', 'El proveedor avisa: hoy llega más tarde. Mueve la entrega: la cocina y las mesas van detrás.', 'Servicio de comidas'],
      h2: ['«Hay una silla rota»', 'Elena repasa la sala antes de abrir. Ve la silla de la mesa 2, lo dice en voz alta y sigue. A Marco le llega al momento.', '«En la mesa 2 hay una silla rota, que Marco la cambie antes de abrir»', ['Cambiar la silla, mesa 2', 'Marco, 12:30', 'done']],
      h3: ['Quien recibe ya lo sabe todo', 'Cuántos son, dónde se sientan y qué no pueden comer: está dentro de la tarea, no en un papel junto a la caja.', 'Mesa 12, 13:15', [['Comensales', '9'], ['Alergias', 'Frutos secos, 1'], ['Turno', 'Comida']]],
      h4: ['Entre un servicio y otro, Elena escribe en su cuaderno. Le hace una foto a la página, y cada línea se convierte en una tarea que revisa antes de enviarla.', [['mesa 12 una trona, Marco', 'Poner una trona, mesa 12', 'Marco'], ['llamar vino a las 11, Sara', 'Llamar por el vino', 'Sara, 11:00'], ['carta nueva, Julia', 'Cambiar la carta', 'Julia'], ['comprar albahaca', 'Comprar albahaca', '¿Quién?', 'ask']]],
      h5: ['Lleno, y sin gritos', 'Elena sube a la terraza y mira el día en un minuto: qué se ha hecho, quién lo ha hecho y qué queda para mañana.', '23'],
      all: 'En un restaurante pequeño, quien enciende los hornos también <strong>recibe al proveedor</strong>. Y quien dirige, si hace falta, <strong>lleva platos</strong>. Taskato Pro no te obliga a elegir: quien dirige lo ve todo y <strong>tiene sus tareas, como los demás</strong>.',
      end: ['El próximo sábado, sin carreras', 'Cuéntanos cuántas mesas tienes. Te lo enseñamos con las tuyas.'], contact: ['¿Cuántas mesas tienes?', 'Cuéntanos cómo es un sábado, de los proveedores al último café, y te enseñamos Taskato Pro con tus horarios.', 'De dónde llegan las reservas', 'p. ej. teléfono, web, sin reserva…', '¿Cuántas mesas y servicios, y qué se os complica más?'],
    },
    cleaning: {
      title: 'Taskato Pro para empresas de limpieza', desc: 'Para empresas de limpieza: cada cliente, llave y servicio tiene su hora y su persona. Si un cliente cierra más tarde, el equipo ya lo sabe.',
      head: ['Cierran a las 18.', 'Abren a las 9.'], lead: 'En medio: oficinas, tiendas y consultas, con sus llaves y sus alarmas. Taskato Pro le da cada trabajo a la persona adecuada y lo mueve todo a la vez cuando cambia la hora.',
      plan: ['¿El cliente cierra más tarde?', 'Mueve la hora de cierre', 'Último paciente', 'Limpieza', 'Repaso y llaves', 'Reabren', 'Listo a las {t}, {n} minutos antes de reabrir.', 'Listo a las {t}, justo a tiempo.', 'Listo a las {t}: los pacientes esperarían {n} minutos.', 'Ni entre dos: listo a las {t}. Mejor avisar a la consulta.'],
      counts: ['en uso', 'por limpiar', 'en limpieza', 'limpios'], tips: ['Hay gente trabajando', 'Se limpia a las {t}', '{who} limpia. Listo a las {t}', 'Limpio. Abren a las {t}'],
      place: ['Oficinas, planta baja', 'Archivo, planta baja', 'Oficinas, primera', 'Sala de reuniones', 'Oficinas, segunda', 'Diseño, segunda', 'Sala de espera', 'Consulta', 'Tienda', 'Peluquería'], first: 'Limpiezas Puerto',
      h0: ['Cada uno sabe adónde va', 'Cinco clientes y una furgoneta. Mientras Marco deja lista la tienda antes de que abra, cada servicio del día ya tiene una hora y un nombre.', '', [['Tienda, antes de abrir', '8:00'], ['Oficinas, primera planta', '9:30'], ['Moqueta, sala de reuniones', '17:00']]],
      h1: ['Primero cierran, luego se limpia', 'La consulta tiene un paciente más. Mueve la hora: la limpieza y las llaves van detrás.', 'Consulta médica, sala de espera'],
      h2: ['«Hay café en la moqueta»', 'Elena dirige, y hoy pasa a ver a un cliente. Ve la mancha, lo dice en voz alta y sigue. A Marco le llega junto a la furgoneta.', '«En la sala de reuniones hay café en la moqueta, que Marco suba con la máquina»', ['Limpiar la moqueta, reuniones', 'Marco, 17:00', 'done']],
      h3: ['Quien entra ya lo sabe todo', 'Dónde está la llave, cómo va la alarma y qué quiere ese cliente: está dentro de la tarea, no en un chat de hace tres días.', 'Oficinas, segunda planta', [['Llave', 'En la conserjería'], ['Servicio', 'A fondo'], ['Horas', '1,5']]],
      h4: ['Elena apunta lo que le piden los clientes. Le hace una foto a la página, y cada línea se convierte en una tarea que revisa antes de enviarla.', [['cristales tienda, Marco', 'Limpiar los cristales, tienda', 'Marco'], ['archivo a las 7, Julia', 'Limpiar el archivo', 'Julia, 7:00'], ['llaves nuevas consulta, Sara', 'Recoger las llaves, consulta', 'Sara'], ['pedir bolsas', 'Pedir bolsas', '¿Quién?', 'ask']]],
      h5: ['Mañana lo encuentran limpio', 'Elena mira el día en un minuto, al lado de la furgoneta: qué clientes están hechos, quién ha ido y qué queda para mañana.', '14'],
      all: 'En una empresa de limpieza pequeña, quien lleva la furgoneta también <strong>friega</strong>. Y quien dirige, si falta alguien, <strong>coge la mopa</strong>. Taskato Pro no te obliga a elegir: quien dirige lo ve todo y <strong>tiene sus tareas, como los demás</strong>.',
      end: ['El próximo lunes, sin llamadas', 'Cuéntanos cuántos clientes llevas. Te lo enseñamos con los tuyos.'], contact: ['¿Cuántos clientes llevas?', 'Oficinas, comunidades, tiendas: cuéntanos cómo es un día y te enseñamos Taskato Pro con tus horarios.', 'Cómo repartes hoy el trabajo', 'p. ej. WhatsApp, Excel, papel…', '¿Cuántos clientes y personas, y qué se os complica más?'],
    },
    building: {
      title: 'Taskato Pro para obras y reformas', desc: 'Para obras y reformas: entregas, oficios y fases con su hora y su persona. Si el camión llega tarde, los que vienen detrás lo saben enseguida.',
      head: ['Primero la ventana.', 'Luego la pintura.'], lead: 'En una obra, cada uno espera a otro. Taskato Pro enlaza los trabajos, le da cada uno a la persona adecuada y lo mueve todo a la vez cuando el camión llega tarde.',
      plan: ['¿El camión llega tarde?', 'Mueve la hora de la entrega', 'Entrega', 'Montaje', 'Sellado', 'Pintura', 'Listo a las {t}, {n} minutos antes de los pintores.', 'Listo a las {t}, justo a tiempo.', 'Listo a las {t}: los pintores esperarían {n} minutos.', 'Ni entre dos: listo a las {t}. Mejor avisar a los pintores.'],
      counts: ['sin empezar', 'a la espera', 'en marcha', 'acabadas'], tips: ['Sin empezar', 'Espera. Se empieza a las {t}', '{who} trabaja aquí hasta las {t}', 'Acabada'],
      place: ['Planta baja, 1', 'Planta baja, 2', 'Planta baja, 3', 'Planta baja, 4', 'Primera, 1', 'Primera, 2', 'Primera, 3', 'Primera, 4', 'Segunda, 1', 'Segunda, 2', 'Segunda, 3', 'Segunda, 4'], first: 'Obras del Puerto',
      h0: ['Cada uno sabe su tajo', 'Doce estancias, cada una en su punto. Mientras Marco prepara el material, cada trabajo del día ya tiene una hora y un nombre.', '', [['Preparar el material', '8:00'], ['Recibir las ventanas', '11:00'], ['Abrir a los pintores', '15:00']]],
      h1: ['Llega el camión, y todo lo demás', 'El proveedor avisa: las ventanas llegan más tarde. Mueve la entrega: el montaje y el sellado van detrás.', 'Primera planta, estancia 3'],
      h2: ['«Falta una tabla en el andamio»', 'Elena dirige la obra y sube a mirar. Ve el hueco, lo dice en voz alta y nadie pasa por ahí. A Marco le llega abajo.', '«En el andamio de la segunda falta una tabla, que Marco la ponga antes de las tres»', ['Poner la tabla, andamio', 'Marco, 14:00', 'done']],
      h3: ['Quien llega ya lo sabe todo', 'Qué color, dónde está el material y si la pared está lista: está dentro de la tarea, no en la cabeza del encargado.', 'Pintar, primera planta', [['Fase', 'Acabados'], ['Materiales', 'Blanco roto, 20 litros'], ['Abre', 'Marco']]],
      h4: ['Elena apunta en su cuaderno mientras recorre la obra. Le hace una foto a la página, y cada línea se convierte en una tarea que revisa antes de enviarla.', [['rodapié baja 1, Marco', 'Poner el rodapié, baja 1', 'Marco'], ['enchufes 1ª, 9:00, Julia', 'Enchufes, primera 1', 'Julia, 9:00'], ['retirar escombro, Sara', 'Retirar el escombro', 'Sara'], ['pedir cemento', 'Pedir cemento', '¿Quién?', 'ask']]],
      h5: ['La obra, un día más cerca', 'Elena sube arriba del todo y mira el día en un minuto: qué estancias se han acabado, quién ha trabajado en ellas y qué espera a mañana.', '12'],
      all: 'En una empresa de reformas, quien recibe el camión también <strong>monta el andamio</strong>. Y quien dirige la obra, si hace falta, <strong>coge la llana</strong>. Taskato Pro no te obliga a elegir: quien dirige lo ve todo y <strong>tiene sus tareas, como los demás</strong>.',
      end: ['El próximo camión, sin sorpresas', 'Cuéntanos cuántas obras llevas. Te lo enseñamos con las tuyas.'], contact: ['¿Cuántas obras llevas?', 'Cuéntanos quién trabaja contigo y qué oficios vienen de fuera, y te enseñamos Taskato Pro con una obra tuya.', 'Cómo organizas hoy las obras', 'p. ej. WhatsApp, Excel, papel…', '¿Cuántas obras a la vez, y qué se os complica más?'],
    },
    service: {
      title: 'Taskato Pro para asistencia técnica y averías', desc: 'Para empresas de asistencia técnica: cada aviso, recambio y visita tiene su hora y su persona. Si una reparación se alarga, la siguiente se mueve.',
      head: ['Llaman a las 9.', 'Funciona a las 12.'], lead: 'En medio: el aviso, el recambio y la furgoneta. Taskato Pro le da cada avería a la persona adecuada y lo mueve todo a la vez cuando una se alarga.',
      plan: ['¿La avería se alarga?', 'Mueve el final de la primera', 'Avería anterior', 'Reparación', 'Prueba', 'Llegan', 'Agua caliente a las {t}, {n} minutos antes de los huéspedes.', 'Agua caliente a las {t}, justo a tiempo.', 'Agua caliente a las {t}: los huéspedes esperarían {n} minutos.', 'Ni entre dos: agua caliente a las {t}. Mejor avisar al hostal.'],
      counts: ['sin averías', 'a la espera', 'en reparación', 'resueltas'], tips: ['Sin averías', 'Vamos a las {t}', '{who} lo repara. Listo a las {t}', 'Resuelto. Funciona'],
      place: ['Calle Mayor 8, caldera', 'Calle Mayor 8, aire', 'Hostal Sol, caldera', 'Hostal Sol, ducha', 'Hostal Sol, radiador', 'Panadería, horno', 'Encima de la panadería, lavadora'], first: 'Averías Puerto',
      h0: ['Cada uno sabe adónde va', 'Los avisos ya están repartidos. Mientras Marco prepara los recambios en el taller, cada visita del día tiene una hora y un nombre.', '', [['Preparar los recambios', '8:00'], ['Taller', '9:00'], ['Lavadora, Calle Mayor 12', '15:30']]],
      h1: ['Si una se alarga, la otra se mueve', 'La caldera de la Calle Mayor da guerra. Mueve el final: la del hostal y su prueba van detrás.', 'Hostal Sol, caldera'],
      h2: ['«Hace falta una válvula»', 'Elena dirige, y hoy también sale a reparar. Ve lo que falta, lo dice en voz alta y sigue. A Marco le llega al taller.', '«En el hostal hace falta una válvula de radiador, que Marco la traiga en la furgoneta»', ['Llevar la válvula, Hostal Sol', 'Marco, 14:00', 'done']],
      h3: ['Quien llama al timbre ya lo sabe todo', 'Qué aparato es, qué le pasa y qué recambio lleva: está dentro de la tarea, no en una llamada de la semana pasada.', 'Lavadora, Calle Mayor 12', [['Equipo', 'Lavadora, 7 kg'], ['Avería', 'Pierde agua'], ['Recambio', 'En la furgoneta']]],
      h4: ['Elena cierra el día en el taller, con su cuaderno. Le hace una foto a la página, y cada línea se convierte en una tarea que revisa antes de enviarla.', [['caldera Mayor 8, Julia', 'Revisar la caldera, Mayor 8', 'Julia'], ['filtro aire a las 10, Sara', 'Cambiar el filtro, Mayor 8', 'Sara, 10:00'], ['ordenar furgoneta, Marco', 'Ordenar la furgoneta', 'Marco'], ['pedir juntas', 'Pedir juntas', '¿Quién?', 'ask']]],
      h5: ['Todas las casas calientes', 'Elena sale a la puerta del taller y mira el día en un minuto: qué se ha resuelto, quién ha ido y qué queda para mañana.', '11'],
      all: 'En un taller pequeño, quien prepara los recambios también <strong>sale a reparar</strong>. Y quien coge el teléfono, si hace falta, <strong>coge la llave inglesa</strong>. Taskato Pro no te obliga a elegir: quien dirige lo ve todo y <strong>tiene sus tareas, como los demás</strong>.',
      end: ['El próximo aviso, a la primera', 'Cuéntanos cuántas visitas hacéis al día. Te lo enseñamos con las tuyas.'], contact: ['¿Cuántas averías al día?', 'Cuéntanos qué reparáis y cuántos salís a la calle, y te enseñamos Taskato Pro con un día vuestro.', 'De dónde llegan los avisos', 'p. ej. teléfono, WhatsApp, web…', '¿Cuántas visitas al día, y qué se os complica más?'],
    },
  },
  en: {
    hotel: {
      title: 'Taskato Pro for hotels: housekeeping in step', desc: 'For hotels: every check-out, room and arrival has a time and a person. When a guest leaves late, housekeeping and the front desk know together.',
      head: ['Leaving by 11.', 'Arriving from 3.'], lead: 'In between: housekeeping, maintenance and the front desk. Taskato Pro gives each job to the right person and moves everything together when the time changes.',
      plan: ['Asked to leave later?', 'Move the check-out time', 'Check-out', 'Room', 'Check and keys', 'Guests in', 'Ready at {t}, {n} minutes before they arrive.', 'Ready at {t}, just in time.', 'Ready at {t}: the guests would wait {n} minutes.', 'Even with two, ready at {t}. Better tell the front desk.'],
      counts: ['occupied', 'leaving today', 'being cleaned', 'ready'], tips: ['Occupied', 'Leaving at {t}', '{who} is on it. Ready at {t}', 'Ready. Guests at {t}'], place: ROOMS, first: 'Harbour Hotel',
      h0: ['Every floor knows its part', 'Four rooms empty and fill up again today. While Mark serves breakfast, every job already has a time and a name.', '', [['Breakfast', '8:00'], ['Front desk', '10:30'], ['Welcome, 102', '15:00']]],
      h1: ['They leave late, housekeeping knows', 'Room 204 asked to leave later. Move the check-out: the room and the last check follow.', 'Room 204'],
      h2: ['“The tap is dripping”', 'Ellen runs housekeeping, and today she’s doing rooms too. She sees the tap in 303, says so out loud and carries on. Mark gets it downstairs.', '“The bathroom tap in 303 is dripping, ask Mark to stop by before three”', ['Fix the tap, 303', 'Mark, 14:00', 'done']],
      h3: ['The front desk doesn’t have to call', 'How many they are, what they asked for and whether the room is ready: it’s inside the task, not in a call upstairs.', 'Check-in, 204', [['Guest', 'The Taylors'], ['Department', 'Front desk'], ['Welcomed by', 'Mark']]],
      h4: ['Ellen writes in her notebook as she does her rounds. She takes a photo of the page, and each line becomes a task she checks before sending it.', [['102 bathroom bulb, Mark', 'Change the bulb, 102', 'Mark'], ['201 cot by 4 pm, Julia', 'Bring the cot, 201', 'Julia, 16:00'], ['count towels, Sara', 'Count the towels', 'Sara'], ['order shampoo', 'Order shampoo', 'Who?', 'ask']]],
      h5: ['Every light is on', 'Ellen goes up to the roof and looks over the day in a minute: which rooms got done, who did them and what’s left for tomorrow.', '16'],
      all: 'In a small hotel, whoever is at the front desk also <strong>serves breakfast</strong>. And the head housekeeper will, if needed, <strong>make the beds</strong>. Taskato Pro doesn’t make you choose: the manager sees everything and <strong>has tasks of their own, like everyone else</strong>.',
      end: ['Next Saturday, no calls upstairs', 'Tell us how many rooms you have. We’ll show it to you with yours.'], contact: ['How many rooms do you have?', 'Tell us what a day of check-ins and check-outs looks like and we’ll show you Taskato Pro with your own times.', 'Hotel software', 'whichever you use, or none', 'How many rooms and floors, and what gets tricky?'],
    },
    restaurant: {
      title: 'Taskato Pro for restaurants: kitchen and tables', desc: 'For restaurants and pizzerias: suppliers, kitchen and tables, each with a time and a person. When the fish is late, the rest moves with it.',
      head: ['Lunch at 1.', 'Dinner at 8.'], lead: 'In between: suppliers, kitchen and tables. Taskato Pro gives each job to the right person and moves everything together when the time changes.',
      plan: ['Fish running late?', 'Move the delivery time', 'Delivery', 'Kitchen', 'Tables', 'Doors open', 'All set at {t}, {n} minutes before you open.', 'All set at {t}, just in time.', 'All set at {t}: guests would wait {n} minutes.', 'Even with two, all set at {t}. Better change the special.'],
      counts: ['with guests', 'to be laid', 'being laid', 'ready'], tips: ['With guests', 'Laid at {t}', '{who} is laying it. Ready at {t}', 'Ready. Guests at {t}'], place: ['Table {n}'], first: 'Harbour Kitchen',
      h0: ['Everyone knows their part', 'Twelve tables, two sittings. While Mark lights the ovens, every job of the day already has a time and a name.', '', [['Light the ovens', '8:00'], ['Take in the fish', '10:30'], ['Lay table 12', '12:45']]],
      h1: ['The fish first, then the tables', 'The supplier calls: they’ll be late today. Move the delivery: the kitchen and the tables follow.', 'Lunch'],
      h2: ['“There’s a broken chair”', 'Ellen checks the room before opening. She sees the chair at table 2, says so out loud and carries on. Mark gets it right away.', '“There’s a broken chair at table 2, ask Mark to swap it before we open”', ['Swap the chair, table 2', 'Mark, 12:30', 'done']],
      h3: ['Whoever welcomes them knows it all', 'How many they are, where they sit and what they can’t eat: it’s inside the task, not on a note by the till.', 'Table 12, 13:15', [['Covers', '9'], ['Allergies', 'Nuts, 1'], ['Shift', 'Lunch']]],
      h4: ['Between lunch and dinner, Ellen writes in her notebook. She takes a photo of the page, and each line becomes a task she checks before sending it.', [['high chair table 12, Mark', 'High chair, table 12', 'Mark'], ['call about wine at 11, Sara', 'Call about the wine', 'Sara, 11:00'], ['new menu, Julia', 'Change the menu', 'Julia'], ['buy basil', 'Buy basil', 'Who?', 'ask']]],
      h5: ['Full house, no shouting', 'Ellen goes up to the roof and looks over the day in a minute: what got done, who did it and what’s left for tomorrow.', '23'],
      all: 'In a small restaurant, whoever lights the ovens also <strong>takes in the deliveries</strong>. And whoever runs it will, if needed, <strong>carry plates</strong>. Taskato Pro doesn’t make you choose: the manager sees everything and <strong>has tasks of their own, like everyone else</strong>.',
      end: ['Next Saturday, no rush', 'Tell us how many tables you have. We’ll show it to you with yours.'], contact: ['How many tables do you have?', 'Tell us what a Saturday looks like, from the first delivery to the last coffee, and we’ll show you Taskato Pro with your own times.', 'Where bookings come from', 'e.g. phone, website, walk-ins…', 'How many tables and sittings, and what gets tricky?'],
    },
    cleaning: {
      title: 'Taskato Pro for cleaning companies', desc: 'For cleaning companies: every customer, key and service has a time and a person. When a customer closes late, the team already knows.',
      head: ['Closed at 6.', 'Open at 9.'], lead: 'In between: offices, shops and surgeries, with their keys and alarms. Taskato Pro gives each job to the right person and moves everything together when the time changes.',
      plan: ['Customer closing late?', 'Move the closing time', 'Last patient', 'Cleaning', 'Check and keys', 'Open again', 'Ready at {t}, {n} minutes before they open.', 'Ready at {t}, just in time.', 'Ready at {t}: the patients would wait {n} minutes.', 'Even with two, ready at {t}. Better let the surgery know.'],
      counts: ['in use', 'to clean', 'being cleaned', 'clean'], tips: ['People at work', 'To be cleaned at {t}', '{who} is cleaning. Ready at {t}', 'Clean. Opens at {t}'],
      place: ['Offices, ground floor', 'Archive, ground floor', 'Offices, first floor', 'Meeting room', 'Offices, second floor', 'Design, second floor', 'Waiting room', 'Surgery', 'Shop', 'Hairdresser’s'], first: 'Harbour Cleaning',
      h0: ['Everyone knows where to go', 'Five customers and one van. While Mark gets the shop ready before it opens, every job of the day already has a time and a name.', '', [['Shop, before opening', '8:00'], ['Offices, first floor', '9:30'], ['Carpet, meeting room', '17:00']]],
      h1: ['They close first, then we clean', 'The surgery has one more patient. Move the time: the cleaning and the keys follow.', 'Surgery, waiting room'],
      h2: ['“There’s coffee on the carpet”', 'Ellen runs the company, and today she’s visiting a customer. She sees the stain, says so out loud and carries on. Mark gets it by the van.', '“There’s coffee on the meeting room carpet, ask Mark to bring up the machine”', ['Clean the carpet, meeting room', 'Mark, 17:00', 'done']],
      h3: ['Whoever goes in knows it all', 'Where the key is, how the alarm works and what this customer wants: it’s inside the task, not in a chat from three days ago.', 'Offices, second floor', [['Key', 'With the porter'], ['Service', 'Deep clean'], ['Hours', '1.5']]],
      h4: ['Ellen writes down what customers ask for. She takes a photo of the page, and each line becomes a task she checks before sending it.', [['shop windows, Mark', 'Clean the windows, shop', 'Mark'], ['archive at 7, Julia', 'Clean the archive', 'Julia, 7:00'], ['new surgery keys, Sara', 'Pick up the keys, surgery', 'Sara'], ['order bags', 'Order bags', 'Who?', 'ask']]],
      h5: ['Tomorrow they’ll find it clean', 'Ellen looks over the day in a minute, next to the van: which customers are done, who went and what’s left for tomorrow.', '14'],
      all: 'In a small cleaning company, whoever drives the van also <strong>mops the floor</strong>. And whoever runs it will, if someone is missing, <strong>do a shift</strong>. Taskato Pro doesn’t make you choose: the manager sees everything and <strong>has tasks of their own, like everyone else</strong>.',
      end: ['Next Monday, no phone calls', 'Tell us how many customers you have. We’ll show it to you with yours.'], contact: ['How many customers do you have?', 'Offices, stairwells, shops: tell us what a day looks like and we’ll show you Taskato Pro with your own times.', 'How you share out work today', 'e.g. WhatsApp, Excel, paper…', 'How many customers and people, and what gets tricky?'],
    },
    building: {
      title: 'Taskato Pro for building and renovation work', desc: 'For building work: deliveries, trades and phases, each with a time and a person. When the lorry is late, whoever comes next knows right away.',
      head: ['Windows first.', 'Then the paint.'], lead: 'On a building site, everyone waits for someone. Taskato Pro links the jobs, gives each one to the right person and moves everything together when the lorry is late.',
      plan: ['Lorry running late?', 'Move the delivery time', 'Delivery', 'Fitting', 'Sealing', 'Painting', 'Ready at {t}, {n} minutes before the painters.', 'Ready at {t}, just in time.', 'Ready at {t}: the painters would wait {n} minutes.', 'Even with two, ready at {t}. Better let the painters know.'],
      counts: ['not started', 'waiting', 'under way', 'finished'], tips: ['Not started', 'Waiting. Starts at {t}', '{who} is working here until {t}', 'Finished'],
      place: ['Ground floor, 1', 'Ground floor, 2', 'Ground floor, 3', 'Ground floor, 4', 'First floor, 1', 'First floor, 2', 'First floor, 3', 'First floor, 4', 'Second floor, 1', 'Second floor, 2', 'Second floor, 3', 'Second floor, 4'], first: 'Harbour Builders',
      h0: ['Everyone knows their patch', 'Twelve rooms, each at its own stage. While Mark gets the materials ready, every job of the day already has a time and a name.', '', [['Get materials ready', '8:00'], ['Take in the windows', '11:00'], ['Let the painters in', '15:00']]],
      h1: ['The lorry comes, then all the rest', 'The supplier calls: the windows will be late. Move the delivery: the fitting and the sealing follow.', 'First floor, room 3'],
      h2: ['“There’s a board missing”', 'Ellen runs the site and goes up to look. She sees the gap in the scaffold, says so out loud and nobody walks there. Mark gets it downstairs.', '“There’s a board missing on the second-floor scaffold, ask Mark to fit it before three”', ['Fit the board, scaffold', 'Mark, 14:00', 'done']],
      h3: ['Whoever arrives knows it all', 'Which colour, where the materials are and whether the wall is ready: it’s inside the task, not in the foreman’s head.', 'Painting, first floor', [['Phase', 'Finishes'], ['Materials', 'Off-white, 20 litres'], ['Let in by', 'Mark']]],
      h4: ['Ellen writes in her notebook as she walks the site. She takes a photo of the page, and each line becomes a task she checks before sending it.', [['skirting ground 1, Mark', 'Fit the skirting, ground 1', 'Mark'], ['sockets first at 9, Julia', 'Sockets, first floor 1', 'Julia, 9:00'], ['clear rubble, Sara', 'Clear the rubble', 'Sara'], ['order cement', 'Order cement', 'Who?', 'ask']]],
      h5: ['One day closer', 'Ellen goes right to the top and looks over the day in a minute: which rooms are finished, who worked on them and what waits for tomorrow.', '12'],
      all: 'In a small building firm, whoever takes in the lorry also <strong>puts up the scaffold</strong>. And whoever runs the site will, if needed, <strong>pick up a trowel</strong>. Taskato Pro doesn’t make you choose: the manager sees everything and <strong>has tasks of their own, like everyone else</strong>.',
      end: ['The next lorry, no surprises', 'Tell us how many sites you run. We’ll show it to you with yours.'], contact: ['How many sites do you run?', 'Tell us who works with you and which trades come from outside, and we’ll show you Taskato Pro with one of your sites.', 'How you organise sites today', 'e.g. WhatsApp, Excel, paper…', 'How many sites at once, and what gets tricky?'],
    },
    service: {
      title: 'Taskato Pro for repairs and technical service', desc: 'For repair companies: every call, spare part and visit has a time and a person. When one repair takes longer, the next one moves with it.',
      head: ['They call at 9.', 'It works by 12.'], lead: 'In between: the call, the spare part and the van. Taskato Pro gives each fault to the right person and moves everything together when one takes longer.',
      plan: ['Repair taking longer?', 'Move the end of the first one', 'Job before', 'Repair', 'Test', 'Guests in', 'Hot water at {t}, {n} minutes before the guests.', 'Hot water at {t}, just in time.', 'Hot water at {t}: the guests would wait {n} minutes.', 'Even with two, hot water at {t}. Better let the hostel know.'],
      counts: ['no faults', 'waiting', 'being repaired', 'fixed'], tips: ['No faults', 'We go at {t}', '{who} is on it. Ready at {t}', 'Fixed. It works'],
      place: ['8 High Street, boiler', '8 High Street, air con', 'Sun Hostel, boiler', 'Sun Hostel, shower', 'Sun Hostel, radiator', 'Bakery, oven', 'Over the bakery, washing machine'], first: 'Harbour Repairs',
      h0: ['Everyone knows where to go', 'The calls are already shared out. While Mark gets the spare parts ready in the workshop, every visit of the day has a time and a name.', '', [['Get the parts ready', '8:00'], ['Workshop', '9:00'], ['Washing machine, 12 High St', '15:30']]],
      h1: ['One takes longer, the next one moves', 'The boiler in the High Street is putting up a fight. Move the end: the one at the hostel and its test follow.', 'Sun Hostel, boiler'],
      h2: ['“We need a valve”', 'Ellen runs the company, and today she’s out repairing too. She sees what’s missing, says so out loud and carries on. Mark gets it in the workshop.', '“We need a radiator valve at the hostel, ask Mark to bring it in the van”', ['Bring the valve, Sun Hostel', 'Mark, 14:00', 'done']],
      h3: ['Whoever rings the bell knows it all', 'Which machine it is, what’s wrong and which part to bring: it’s inside the task, not in a phone call from last week.', 'Washing machine, 12 High Street', [['Device', 'Washing machine, 7 kg'], ['Fault', 'Leaking'], ['Part', 'In the van']]],
      h4: ['Ellen ends the day in the workshop, with her notebook. She takes a photo of the page, and each line becomes a task she checks before sending it.', [['boiler 8 High St, Julia', 'Check the boiler, 8 High St', 'Julia'], ['air filter at 10, Sara', 'Change the filter, 8 High St', 'Sara, 10:00'], ['tidy the van, Mark', 'Tidy the van', 'Mark'], ['order seals', 'Order seals', 'Who?', 'ask']]],
      h5: ['Every home is warm', 'Ellen steps outside the workshop and looks over the day in a minute: what got fixed, who went and what’s left for tomorrow.', '11'],
      all: 'In a small workshop, whoever gets the parts ready also <strong>goes out to repair</strong>. And whoever answers the phone will, if needed, <strong>pick up a spanner</strong>. Taskato Pro doesn’t make you choose: the manager sees everything and <strong>has tasks of their own, like everyone else</strong>.',
      end: ['The next call, right first time', 'Tell us how many visits you make a day. We’ll show it to you with yours.'], contact: ['How many repairs a day?', 'Tell us what you repair and how many of you are on the road, and we’ll show you Taskato Pro with one of your days.', 'Where calls come from', 'e.g. phone, WhatsApp, website…', 'How many visits a day, and what gets tricky?'],
    },
  },
  it: {
    hotel: {
      title: 'Taskato Pro per hotel: piani e reception insieme', desc: 'Per hotel: ogni uscita, camera e arrivo ha un’ora e una persona. Se un ospite esce più tardi, piani e reception lo sanno nello stesso momento.',
      head: ['Partono alle 11.', 'Arrivano alle 15.'], lead: 'In mezzo ci sono i piani, la manutenzione e la reception. Taskato Pro dà ogni lavoro alla persona giusta e sposta tutto insieme quando cambia l’orario.',
      plan: ['Chiedono di uscire più tardi?', 'Sposta l’ora di uscita', 'Uscita', 'Camera', 'Controllo e chiavi', 'Arrivano', 'Pronta alle {t}, {n} minuti prima dell’arrivo.', 'Pronta alle {t}, giusto in tempo.', 'Pronta alle {t}: gli ospiti aspetterebbero {n} minuti.', 'Anche in due, pronta alle {t}. Meglio avvisare la reception.'],
      counts: ['occupate', 'in uscita', 'in pulizia', 'pronte'], tips: ['Occupata', 'Escono alle {t}', '{who} la prepara. Pronta alle {t}', 'Pronta. Arrivano alle {t}'], place: ROOMS, first: 'Hotel del Porto',
      h0: ['Ogni piano sa la sua parte', 'Quattro camere oggi si svuotano e si riempiono. Mentre Marco serve le colazioni, ogni lavoro ha già un’ora e un nome.', '', [['Colazioni', '8:00'], ['Reception', '10:30'], ['Accoglienza, 102', '15:00']]],
      h1: ['Escono tardi, e i piani lo sanno già', 'Alla 204 hanno chiesto di uscire più tardi. Sposta l’uscita: la camera e il controllo vanno dietro.', 'Camera 204'],
      h2: ['«Il rubinetto perde»', 'Elena è la governante, e oggi fa anche le camere. Vede il rubinetto della 303, lo dice a voce e va avanti. A Marco arriva al piano terra.', '«Alla 303 perde il rubinetto del bagno, Marco passi prima delle tre»', ['Riparare il rubinetto, 303', 'Marco, 14:00', 'done']],
      h3: ['La reception non deve chiamare', 'Quanti sono, cosa hanno chiesto e se la camera è pronta: è dentro l’attività, non in una telefonata ai piani.', 'Check-in, 204', [['Ospite', 'Famiglia Conti'], ['Reparto', 'Reception'], ['Accoglie', 'Marco']]],
      h4: ['Elena scrive sul quaderno mentre fa il giro. Fotografa la pagina, e ogni riga diventa un’attività che controlla prima di inviarla.', [['102 lampadina bagno, Marco', 'Cambiare la lampadina, 102', 'Marco'], ['201 culla alle 16, Giulia', 'Portare la culla, 201', 'Giulia, 16:00'], ['contare asciugamani, Sara', 'Contare gli asciugamani', 'Sara'], ['ordinare shampoo', 'Ordinare lo shampoo', 'Chi?', 'ask']]],
      h5: ['Tutte le luci accese', 'Elena sale in terrazza e guarda la giornata in un minuto: quali camere sono state fatte, chi le ha fatte e cosa resta per domani.', '16'],
      all: 'In un hotel piccolo chi sta alla reception <strong>serve anche la colazione</strong>. E la governante, se serve, <strong>rifà le camere</strong>. Taskato Pro non ti fa scegliere: chi dirige vede tutto e <strong>ha le sue attività, come gli altri</strong>.',
      end: ['Sabato prossimo, senza telefonate ai piani', 'Raccontaci quante camere hai. Te lo mostriamo con le tue.'], contact: ['Quante camere hai?', 'Raccontaci com’è un giorno di arrivi e partenze e ti mostriamo Taskato Pro con i tuoi orari.', 'Gestionale dell’hotel', 'quello che usi, o nessuno', 'Quante camere e piani, e cosa vi complica di più la giornata?'],
    },
    restaurant: {
      title: 'Taskato Pro per ristoranti: cucina e sala insieme', desc: 'Per ristoranti e pizzerie: fornitori, cucina e tavoli, ognuno con un’ora e una persona. Se il pesce arriva tardi, il resto si sposta di conseguenza.',
      head: ['Pranzo alle 13.', 'Cena alle 20.'], lead: 'In mezzo ci sono fornitori, cucina e sala. Taskato Pro dà ogni lavoro alla persona giusta e sposta tutto insieme quando cambia l’orario.',
      plan: ['Il pesce arriva tardi?', 'Sposta l’ora della consegna', 'Consegna', 'Cucina', 'Tavoli', 'Si apre', 'Tutto pronto alle {t}, {n} minuti prima di aprire.', 'Tutto pronto alle {t}, giusto in tempo.', 'Tutto pronto alle {t}: i clienti aspetterebbero {n} minuti.', 'Anche in due, tutto pronto alle {t}. Meglio cambiare il piatto del giorno.'],
      counts: ['con clienti', 'da apparecchiare', 'si apparecchia', 'pronti'], tips: ['Con clienti', 'Si apparecchia alle {t}', '{who} apparecchia. Pronto alle {t}', 'Pronto. Arrivano alle {t}'], place: ['Tavolo {n}'], first: 'Trattoria del Porto',
      h0: ['Ognuno sa la sua parte', 'Dodici tavoli e due servizi. Mentre Marco accende i forni, ogni lavoro del giorno ha già un’ora e un nome.', '', [['Accendere i forni', '8:00'], ['Ricevere il pesce', '10:30'], ['Apparecchiare il 12', '12:45']]],
      h1: ['Prima il pesce, poi i tavoli', 'Il fornitore avvisa: oggi arriva più tardi. Sposta la consegna: la cucina e i tavoli vanno dietro.', 'Servizio del pranzo'],
      h2: ['«C’è una sedia rotta»', 'Elena controlla la sala prima di aprire. Vede la sedia del tavolo 2, lo dice a voce e va avanti. A Marco arriva subito.', '«Al tavolo 2 c’è una sedia rotta, Marco la cambi prima di aprire»', ['Cambiare la sedia, tavolo 2', 'Marco, 12:30', 'done']],
      h3: ['Chi accoglie sa già tutto', 'Quanti sono, dove si siedono e cosa non possono mangiare: è dentro l’attività, non su un foglietto vicino alla cassa.', 'Tavolo 12, 13:15', [['Coperti', '9'], ['Allergie', 'Frutta secca, 1'], ['Turno', 'Pranzo']]],
      h4: ['Tra un servizio e l’altro Elena scrive sul quaderno. Fotografa la pagina, e ogni riga diventa un’attività che controlla prima di inviarla.', [['seggiolone al 12, Marco', 'Mettere il seggiolone, tavolo 12', 'Marco'], ['chiamare vino alle 11, Sara', 'Chiamare per il vino', 'Sara, 11:00'], ['menu nuovo, Giulia', 'Cambiare il menu', 'Giulia'], ['comprare basilico', 'Comprare il basilico', 'Chi?', 'ask']]],
      h5: ['Tutto pieno, e nessuno grida', 'Elena sale in terrazza e guarda la giornata in un minuto: cosa è stato fatto, chi l’ha fatto e cosa resta per domani.', '23'],
      all: 'In un ristorante piccolo chi accende i forni <strong>riceve anche i fornitori</strong>. E chi dirige, se serve, <strong>porta i piatti</strong>. Taskato Pro non ti fa scegliere: chi dirige vede tutto e <strong>ha le sue attività, come gli altri</strong>.',
      end: ['Sabato prossimo, senza correre', 'Raccontaci quanti tavoli hai. Te lo mostriamo con i tuoi.'], contact: ['Quanti tavoli hai?', 'Raccontaci com’è un sabato, dai fornitori all’ultimo caffè, e ti mostriamo Taskato Pro con i tuoi orari.', 'Da dove arrivano le prenotazioni', 'es. telefono, sito, senza prenotazione…', 'Quanti tavoli e servizi, e cosa vi complica di più la giornata?'],
    },
    cleaning: {
      title: 'Taskato Pro per imprese di pulizie', desc: 'Per imprese di pulizie: ogni cliente, chiave e servizio ha un’ora e una persona. Se un cliente chiude più tardi, la squadra lo sa già.',
      head: ['Chiudono alle 18.', 'Aprono alle 9.'], lead: 'In mezzo ci sono uffici, negozi e studi, con le loro chiavi e i loro allarmi. Taskato Pro dà ogni lavoro alla persona giusta e sposta tutto insieme quando cambia l’orario.',
      plan: ['Il cliente chiude più tardi?', 'Sposta l’ora di chiusura', 'Ultimo paziente', 'Pulizia', 'Controllo e chiavi', 'Riaprono', 'Pronto alle {t}, {n} minuti prima della riapertura.', 'Pronto alle {t}, giusto in tempo.', 'Pronto alle {t}: i pazienti aspetterebbero {n} minuti.', 'Anche in due, pronto alle {t}. Meglio avvisare lo studio.'],
      counts: ['in uso', 'da pulire', 'in pulizia', 'puliti'], tips: ['C’è gente al lavoro', 'Si pulisce alle {t}', '{who} pulisce. Pronto alle {t}', 'Pulito. Aprono alle {t}'],
      place: ['Uffici, piano terra', 'Archivio, piano terra', 'Uffici, primo piano', 'Sala riunioni', 'Uffici, secondo piano', 'Grafici, secondo piano', 'Sala d’attesa', 'Studio medico', 'Negozio', 'Parrucchiere'], first: 'Pulizie del Porto',
      h0: ['Ognuno sa dove andare', 'Cinque clienti e un furgone. Mentre Marco prepara il negozio prima dell’apertura, ogni servizio del giorno ha già un’ora e un nome.', '', [['Negozio, prima di aprire', '8:00'], ['Uffici, primo piano', '9:30'], ['Moquette, sala riunioni', '17:00']]],
      h1: ['Prima chiudono, poi si pulisce', 'Lo studio medico ha un paziente in più. Sposta l’ora: la pulizia e le chiavi vanno dietro.', 'Studio medico, sala d’attesa'],
      h2: ['«C’è caffè sulla moquette»', 'Elena dirige, e oggi passa da un cliente. Vede la macchia, lo dice a voce e va avanti. A Marco arriva accanto al furgone.', '«In sala riunioni c’è caffè sulla moquette, Marco salga con la macchina»', ['Pulire la moquette, riunioni', 'Marco, 17:00', 'done']],
      h3: ['Chi entra sa già tutto', 'Dov’è la chiave, come funziona l’allarme e cosa vuole quel cliente: è dentro l’attività, non in una chat di tre giorni fa.', 'Uffici, secondo piano', [['Chiave', 'In portineria'], ['Servizio', 'A fondo'], ['Ore', '1,5']]],
      h4: ['Elena scrive quello che chiedono i clienti. Fotografa la pagina, e ogni riga diventa un’attività che controlla prima di inviarla.', [['vetri negozio, Marco', 'Pulire i vetri, negozio', 'Marco'], ['archivio alle 7, Giulia', 'Pulire l’archivio', 'Giulia, 7:00'], ['chiavi nuove studio, Sara', 'Ritirare le chiavi, studio', 'Sara'], ['ordinare sacchi', 'Ordinare i sacchi', 'Chi?', 'ask']]],
      h5: ['Domani trovano tutto pulito', 'Elena guarda la giornata in un minuto, accanto al furgone: quali clienti sono fatti, chi ci è andato e cosa resta per domani.', '14'],
      all: 'In un’impresa di pulizie piccola chi guida il furgone <strong>lava anche i pavimenti</strong>. E chi dirige, se manca qualcuno, <strong>fa un turno</strong>. Taskato Pro non ti fa scegliere: chi dirige vede tutto e <strong>ha le sue attività, come gli altri</strong>.',
      end: ['Lunedì prossimo, senza telefonate', 'Raccontaci quanti clienti segui. Te lo mostriamo con i tuoi.'], contact: ['Quanti clienti segui?', 'Uffici, condomini, negozi: raccontaci com’è una giornata e ti mostriamo Taskato Pro con i tuoi orari.', 'Come dividi il lavoro oggi', 'es. WhatsApp, Excel, carta…', 'Quanti clienti e persone, e cosa vi complica di più la giornata?'],
    },
    building: {
      title: 'Taskato Pro per cantieri e ristrutturazioni', desc: 'Per cantieri e ristrutturazioni: consegne, mestieri e fasi, ognuno con un’ora e una persona. Se il camion ritarda, chi viene dopo lo sa subito.',
      head: ['Prima le finestre.', 'Poi la vernice.'], lead: 'In cantiere ognuno aspetta qualcun altro. Taskato Pro collega i lavori, dà ognuno alla persona giusta e sposta tutto insieme quando il camion arriva tardi.',
      plan: ['Il camion arriva tardi?', 'Sposta l’ora della consegna', 'Consegna', 'Montaggio', 'Sigillatura', 'Vernice', 'Pronto alle {t}, {n} minuti prima degli imbianchini.', 'Pronto alle {t}, giusto in tempo.', 'Pronto alle {t}: gli imbianchini aspetterebbero {n} minuti.', 'Anche in due, pronto alle {t}. Meglio avvisare gli imbianchini.'],
      counts: ['da iniziare', 'in attesa', 'in corso', 'finite'], tips: ['Da iniziare', 'In attesa. Si comincia alle {t}', '{who} lavora qui fino alle {t}', 'Finita'],
      place: ['Piano terra, 1', 'Piano terra, 2', 'Piano terra, 3', 'Piano terra, 4', 'Primo piano, 1', 'Primo piano, 2', 'Primo piano, 3', 'Primo piano, 4', 'Secondo piano, 1', 'Secondo piano, 2', 'Secondo piano, 3', 'Secondo piano, 4'], first: 'Edilizia Porto',
      h0: ['Ognuno sa il suo pezzo', 'Dodici stanze, ognuna al suo punto. Mentre Marco prepara i materiali, ogni lavoro del giorno ha già un’ora e un nome.', '', [['Preparare i materiali', '8:00'], ['Ricevere le finestre', '11:00'], ['Aprire agli imbianchini', '15:00']]],
      h1: ['Arriva il camion, poi tutto il resto', 'Il fornitore avvisa: le finestre arrivano più tardi. Sposta la consegna: il montaggio e la sigillatura vanno dietro.', 'Primo piano, stanza 3'],
      h2: ['«Manca una tavola»', 'Elena dirige il cantiere e sale a guardare. Vede il buco nel ponteggio, lo dice a voce e nessuno passa di lì. A Marco arriva a terra.', '«Sul ponteggio del secondo piano manca una tavola, Marco la metta prima delle tre»', ['Mettere la tavola, ponteggio', 'Marco, 14:00', 'done']],
      h3: ['Chi arriva sa già tutto', 'Che colore, dov’è il materiale e se la parete è pronta: è dentro l’attività, non nella testa del capocantiere.', 'Imbiancare, primo piano', [['Fase', 'Finiture'], ['Materiali', 'Bianco panna, 20 litri'], ['Apre', 'Marco']]],
      h4: ['Elena scrive sul quaderno mentre gira il cantiere. Fotografa la pagina, e ogni riga diventa un’attività che controlla prima di inviarla.', [['battiscopa terra 1, Marco', 'Mettere il battiscopa, terra 1', 'Marco'], ['prese al primo, 9, Giulia', 'Prese, primo piano 1', 'Giulia, 9:00'], ['portare via macerie, Sara', 'Portare via le macerie', 'Sara'], ['ordinare cemento', 'Ordinare il cemento', 'Chi?', 'ask']]],
      h5: ['Un giorno più vicini alla fine', 'Elena sale in cima e guarda la giornata in un minuto: quali stanze sono finite, chi ci ha lavorato e cosa aspetta domani.', '12'],
      all: 'In un’impresa edile piccola chi riceve il camion <strong>monta anche il ponteggio</strong>. E chi dirige il cantiere, se serve, <strong>prende in mano la cazzuola</strong>. Taskato Pro non ti fa scegliere: chi dirige vede tutto e <strong>ha le sue attività, come gli altri</strong>.',
      end: ['Il prossimo camion, senza sorprese', 'Raccontaci quanti cantieri segui. Te lo mostriamo con i tuoi.'], contact: ['Quanti cantieri segui?', 'Raccontaci chi lavora con te e quali mestieri vengono da fuori, e ti mostriamo Taskato Pro con un tuo cantiere.', 'Come organizzi i cantieri oggi', 'es. WhatsApp, Excel, carta…', 'Quanti cantieri insieme, e cosa vi complica di più la giornata?'],
    },
    service: {
      title: 'Taskato Pro per assistenza tecnica e guasti', desc: 'Per chi fa assistenza tecnica: ogni chiamata, ricambio e visita ha un’ora e una persona. Se una riparazione si allunga, quella dopo si sposta.',
      head: ['Chiamano alle 9.', 'Funziona alle 12.'], lead: 'In mezzo ci sono la chiamata, il ricambio e il furgone. Taskato Pro dà ogni guasto alla persona giusta e sposta tutto insieme quando uno si allunga.',
      plan: ['La riparazione si allunga?', 'Sposta la fine della prima', 'Lavoro prima', 'Riparazione', 'Collaudo', 'Arrivano', 'Acqua calda alle {t}, {n} minuti prima degli ospiti.', 'Acqua calda alle {t}, giusto in tempo.', 'Acqua calda alle {t}: gli ospiti aspetterebbero {n} minuti.', 'Anche in due, acqua calda alle {t}. Meglio avvisare l’ostello.'],
      counts: ['senza guasti', 'in attesa', 'in riparazione', 'risolti'], tips: ['Nessun guasto', 'Si va alle {t}', '{who} lo ripara. Pronto alle {t}', 'Risolto. Funziona'],
      place: ['Via Roma 8, caldaia', 'Via Roma 8, condizionatore', 'Ostello Sole, caldaia', 'Ostello Sole, doccia', 'Ostello Sole, termosifone', 'Panificio, forno', 'Sopra il panificio, lavatrice'], first: 'Assistenza Porto',
      h0: ['Ognuno sa dove andare', 'Le chiamate sono già divise. Mentre Marco prepara i ricambi in officina, ogni visita del giorno ha un’ora e un nome.', '', [['Preparare i ricambi', '8:00'], ['Officina', '9:00'], ['Lavatrice, Via Roma 12', '15:30']]],
      h1: ['Una si allunga, l’altra si sposta', 'La caldaia di Via Roma fa i capricci. Sposta la fine: quella dell’ostello e il suo collaudo vanno dietro.', 'Ostello Sole, caldaia'],
      h2: ['«Serve una valvola»', 'Elena dirige, e oggi esce anche lei a riparare. Vede cosa manca, lo dice a voce e va avanti. A Marco arriva in officina.', '«All’ostello serve una valvola per il termosifone, Marco la porti con il furgone»', ['Portare la valvola, Ostello Sole', 'Marco, 14:00', 'done']],
      h3: ['Chi suona alla porta sa già tutto', 'Che apparecchio è, cosa ha e quale ricambio serve: è dentro l’attività, non in una telefonata della settimana scorsa.', 'Lavatrice, Via Roma 12', [['Apparecchio', 'Lavatrice, 7 kg'], ['Guasto', 'Perde acqua'], ['Ricambio', 'Nel furgone']]],
      h4: ['Elena chiude la giornata in officina, con il suo quaderno. Fotografa la pagina, e ogni riga diventa un’attività che controlla prima di inviarla.', [['caldaia via Roma 8, Giulia', 'Controllare la caldaia, Roma 8', 'Giulia'], ['filtro aria alle 10, Sara', 'Cambiare il filtro, Roma 8', 'Sara, 10:00'], ['riordinare furgone, Marco', 'Riordinare il furgone', 'Marco'], ['ordinare guarnizioni', 'Ordinare le guarnizioni', 'Chi?', 'ask']]],
      h5: ['Tutte le case al caldo', 'Elena esce sulla porta dell’officina e guarda la giornata in un minuto: cosa è stato risolto, chi ci è andato e cosa resta per domani.', '11'],
      all: 'In un’officina piccola chi prepara i ricambi <strong>esce anche a riparare</strong>. E chi risponde al telefono, se serve, <strong>prende in mano la chiave inglese</strong>. Taskato Pro non ti fa scegliere: chi dirige vede tutto e <strong>ha le sue attività, come gli altri</strong>.',
      end: ['La prossima chiamata, al primo colpo', 'Raccontaci quante visite fate al giorno. Te lo mostriamo con le tue.'], contact: ['Quanti guasti al giorno?', 'Raccontaci cosa riparate e in quanti siete in giro, e ti mostriamo Taskato Pro con una vostra giornata.', 'Da dove arrivano le chiamate', 'es. telefono, WhatsApp, sito…', 'Quante visite al giorno, e cosa vi complica di più la giornata?'],
    },
  },
};

/** The page of a trade: the words of the holiday flats, with its own in their place. */
export function forTrade(p: ProText, lang: ProLang, trade: Trade): ProText {
  if (trade === 'rentals') return p;
  const w = WORDS[lang][trade], k = COMMON[lang], at = TIMES[trade], mon = MONDAY.includes(trade), [h0, h1, h2, h3, h4, h5] = p.hours;
  const [title, move, out, clean, prep, arrive, early, exact, late, both] = w.plan, four = ([g, o, c, r]: [string, string, string, string]) => ({ g, o, c, r });
  const tomorrow = mon ? k.tomorrow : h4.card.title;
  return {
    ...p,
    pages: { ...p.pages, home: { title: w.title, desc: w.desc } },
    nav: { ...p.nav, day: mon ? k.nav : p.nav.day },
    hero: { ...p.hero, h1: w.head, lead: w.lead, see: mon ? k.see : p.hero.see, soon: k.soon },
    plan: { ...p.plan, title, move, out, clean, prep, arrive, live: { ...p.plan.live, early, exact, late, both } },
    dial: { ...p.dial, title: mon ? k.title : p.dial.title, counts: four(w.counts), tips: four(w.tips) }, place: w.place,
    hours: [
      { ...h0, time: at[0], h2: w.h0[0], p: w.h0[1], card: { title: k.morning, rows: w.h0[3] } },
      { ...h1, time: at[1], h2: w.h1[0], p: w.h1[1], card: { title: w.h1[2], rows: [] } },
      { ...h2, time: at[2], h2: w.h2[0], p: w.h2[1], card: { ...h2.card, quote: w.h2[2], rows: [w.h2[3]] } },
      { ...h3, time: at[3], h2: w.h3[0], p: w.h3[1], card: { title: w.h3[2], rows: w.h3[3] } },
      { ...h4, time: at[4], p: w.h4[0], card: { title: tomorrow, rows: [] }, page: { ...h4.page!, title: tomorrow, lines: w.h4[1] } },
      { ...h5, time: at[5], h2: w.h5[0], p: w.h5[1], card: { title: mon ? k.card : h5.card.title, rows: [[k.done, w.h5[2], 'done'], [k.left, '4']], note: k.note } },
    ],
    all: w.all, screens: { ...p.screens, lead: k.screens }, yours: { ...p.yours, first: w.first },
    state: { ...p.state, lead: k.state, trying: [p.state.trying[0], k.trying], doing: [p.state.doing[0], k.doing] },
    price: { ...p.price, ...k.price }, faq: { ...p.faq, items: [...k.faq, p.faq.items.at(-1)!] },
    end: { h2: w.end[0], lead: w.end[1] },
    contact: { h1: w.contact[0], lead: w.contact[1], form: { ...p.contact.form, company: k.company, crm: w.contact[2], crmHint: w.contact[3], message: w.contact[4] } },
  };
}
