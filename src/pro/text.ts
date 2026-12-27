// Every word of the Taskato Pro pages. Spanish sets the shape; tests/pro.test.ts checks the others.
import type { ProLang } from './routes.ts';

type Row = [what: string, detail: string, tone?: 'wait' | 'done'];
type Hour = { time: string; h2: string; p: string; card: { title: string; quote?: string; rows: Row[]; note?: string } };
type Trade = { name: string; task: string; fields: [string, string][] };

export type ProText = {
  pages: Record<'home' | 'contact' | 'thanks', { title: string; desc: string }>;
  nav: { day: string; does: string; faq: string; talk: string; site: string; siteOf: string };
  hero: { h1: [string, string]; lead: string; try: string; see: string; soon: string };
  plan: {
    title: string; move: string; out: string; clean: string; prep: string; arrive: string;
    live: { early: string; exact: string; late: string; both: string; add: string; alone: string; one: string; two: string };
  };
  states: { g: string; o: string; c: string; r: string }; house: string; houses: string[]; board: string; example: string;
  hours: [Hour, Hour, Hour, Hour, Hour];
  all: string;
  yours: { h2: string; lead: string; name: string; first: string; colour: string; colours: string[]; trade: string; today: string; who: string; confirm: string; later: string; trades: Trade[] };
  state: { h2: string; lead: string; done: [string, string[]]; doing: [string, string[]] };
  faq: { h2: string; items: [string, string][] };
  end: { h2: string; lead: string };
  contact: { h1: string; lead: string; form: { company: string; team: string; crm: string; crmHint: string; message: string; waitlist: string } };
  thanks: { h1: string; lead: string; back: string };
};

const es: ProText = {
  pages: {
    home: { title: 'Taskato Pro: limpiezas, llaves y check-in, coordinados', desc: 'Para apartamentos turísticos y hoteles: cada salida, limpieza y llegada tiene su hora y su persona. Si algo se retrasa, lo demás se mueve con ello.' },
    contact: { title: 'Prueba Taskato Pro', desc: 'Buscamos los primeros alojamientos para probar Taskato Pro. Cuéntanos cuántas casas o habitaciones llevas y quién trabaja contigo.' },
    thanks: { title: 'Mensaje recibido', desc: 'Hemos recibido tu mensaje sobre Taskato Pro.' },
  },
  nav: { day: 'Un sábado', does: 'Qué hace', faq: 'Preguntas', talk: 'Hablemos', site: 'Taskato', siteOf: 'Taskato para inmobiliarias' },
  hero: { h1: ['Salen a las 11.', 'Entran a las 15.'], lead: 'En medio: limpiezas, llaves y bienvenidas. Taskato Pro le da cada trabajo a la persona adecuada y lo mueve todo a la vez cuando cambia la hora.', try: 'Pruébalo con nosotros', see: 'Mira un sábado', soon: 'En preparación. Buscamos los primeros alojamientos.' },
  plan: {
    title: '¿Los huéspedes salen más tarde?', move: 'Mueve la hora de salida', out: 'Salida', clean: 'Limpieza', prep: 'Llaves y bienvenida', arrive: 'Llegan',
    live: { early: 'Lista a las {t}, {n} minutos antes de los huéspedes.', exact: 'Lista a las {t}, justo a tiempo.', late: 'Lista a las {t}: los huéspedes esperarían {n} minutos.', both: 'Ni entre dos: lista a las {t}. Mejor avisar a los huéspedes.', add: 'Que vaya también Marco', alone: 'Con Julia basta', one: 'Julia', two: 'Julia y Marco' },
  },
  states: { g: 'Ocupada', o: 'Salen hoy', c: 'Limpieza', r: 'Lista' }, house: 'Casa {name}', houses: ['Limón', 'Olivo', 'Higo', 'Mirto', 'Salvia', 'Tomillo', 'Laurel', 'Menta'], board: 'Las ocho casas a esta hora', example: 'Personas y casas de ejemplo.',
  hours: [
    { time: '8:10', h2: 'Cada uno sabe lo suyo', p: 'Cuatro salidas y cuatro llegadas. Cada una tiene su limpieza, su hora y un nombre. Nadie pregunta «¿y yo qué hago?».', card: { title: 'La mañana de Julia', rows: [['Salida, Menta', '10:00'], ['Limpieza, Menta', '10:15'], ['Limpieza, Limón', '11:15']] } },
    { time: '11:20', h2: 'Primero salen, luego se limpia', p: 'En Salvia los huéspedes siguen dentro. La limpieza está enlazada a la salida y no se puede cerrar antes de tiempo.', card: { title: 'Casa Salvia', rows: [['Salida', 'Con retraso', 'wait'], ['Limpieza, Marco', 'Espera a la salida', 'wait']] } },
    { time: '12:40', h2: '«El grifo gotea»', p: 'Hoy Elena, que dirige, también limpia. Ve el grifo, lo dice en voz alta y sigue. La tarea ya tiene casa, persona y hora.', card: { title: 'Elena dicta', quote: '«En Higo gotea el grifo del baño, que pase Marco antes de las tres»', rows: [['Arreglar el grifo', 'Marco, 15:00', 'done']] } },
    { time: '15:10', h2: 'Quien recibe ya lo sabe todo', p: 'La dirección, dónde están las llaves, cuántos llegan y a qué hora: está dentro de la tarea, no en un chat de hace tres días.', card: { title: 'Check-in, Casa Limón', rows: [['Huéspedes', '4, llegan a las 15:30'], ['Llaves', 'Cajetín junto a la puerta'], ['Recibe', 'Marco']] } },
    { time: '22:00', h2: 'Ocho casas con luz', p: 'Elena mira el día en un minuto: qué se ha hecho, quién lo ha hecho y qué queda para mañana.', card: { title: 'Sábado', rows: [['Hechas', '16', 'done'], ['Para mañana', '1']], note: 'Personas y casas de ejemplo.' } },
  ],
  all: 'En un alojamiento pequeño, quien hace el check-in también <strong>prepara el desayuno</strong>. Y quien dirige, si hace falta, <strong>coge la aspiradora</strong>. Taskato Pro no te obliga a elegir: quien dirige lo ve todo y <strong>tiene sus tareas, como los demás</strong>.',
  yours: {
    h2: 'Con tu nombre, a tu manera', lead: 'Empezamos por el alojamiento. Los demás oficios vienen después, y cada uno trae los datos que necesita.', name: 'Cómo se llama tu negocio', first: 'Casas del Puerto', colour: 'Tu color', colours: ['Azul', 'Verde', 'Violeta', 'Ocre', 'Tinta'], trade: 'A qué te dedicas', today: 'Hoy', who: 'Para ti, 11:15', confirm: 'Hecha', later: 'Más tarde',
    trades: [
      { name: 'Apartamentos turísticos', task: 'Limpiar y cambiar las sábanas', fields: [['Casa', 'Limón'], ['Huéspedes', '4'], ['Llaves', 'Cajetín junto a la puerta']] },
      { name: 'Hotel', task: 'Preparar la habitación', fields: [['Habitación', '204'], ['Huésped', 'Familia Ortega'], ['Departamento', 'Pisos']] },
      { name: 'Restaurante', task: 'Montar la mesa grande', fields: [['Mesa', '12'], ['Comensales', '9'], ['Turno', 'Cena']] },
      { name: 'Limpieza', task: 'Oficinas de la segunda planta', fields: [['Cliente', 'Estudio Vega'], ['Servicio', 'A fondo'], ['Horas', '3']] },
      { name: 'Reformas', task: 'Colocar el suelo', fields: [['Obra', 'Calle Mayor 8'], ['Fase', 'Acabados'], ['Materiales', 'Gres 60 × 60']] },
      { name: 'Asistencia técnica', task: 'Revisar la caldera', fields: [['Cliente', 'Hostal Sol'], ['Equipo', 'Caldera de gas'], ['Prioridad', 'Urgente']] },
    ],
  },
  state: {
    h2: 'En qué punto estamos', lead: 'Taskato Pro todavía no está abierto a todo el mundo. Esto es lo que ya hace y lo que estamos construyendo.',
    done: ['Ya funciona', ['Tareas con persona, hora y avisos', 'Tareas enlazadas: una espera a otra y se mueven juntas', 'Dictado en español, inglés e italiano', 'Fotos y notas en cada tarea', 'Datos a medida de cada oficio', 'Tu nombre, tu logotipo y tu color', 'Web y iPhone']],
    doing: ['En construcción', ['Tareas que nacen solas de las reservas de Airbnb y Booking', 'Ficha de cada casa, con códigos y llaves', 'Aviso de averías con foto', 'App para Android']],
  },
  faq: {
    h2: 'Antes de escribirnos',
    items: [
      ['¿Puedo usarlo ya?', 'Todavía no por tu cuenta. Lo abrimos alojamiento por alojamiento, empezando por quien lleva apartamentos turísticos. Escríbenos y te decimos cuándo.'],
      ['¿Cuánto cuesta?', 'Aún no tiene precio. Lo sabrás antes de empezar, nunca después.'],
      ['¿Tengo que cambiar mi programa de reservas?', 'No. Taskato Pro no toca precios, reservas ni pagos. Se ocupa del trabajo de las personas: quién hace qué, dónde y a qué hora.'],
      ['¿Cómo llegarán las reservas?', 'Con el enlace de calendario que Airbnb y Booking dan a cada anuncio. Lo estamos construyendo. Mientras tanto, las tareas se crean a mano, a partir de una plantilla o dictando.'],
      ['Quien limpia, ¿necesita un ordenador?', 'No, le basta el móvil. Ve sus tareas del día y las cierra con un toque.'],
      ['¿En qué se diferencia de Taskato?', 'Taskato está hecho para inmobiliarias. Taskato Pro lleva la misma idea a otros negocios, con los datos de cada oficio y con tu marca.'],
    ],
  },
  end: { h2: 'El próximo sábado, sin carreras', lead: 'Cuéntanos cuántas casas o habitaciones llevas. Te lo enseñamos con las tuyas.' },
  contact: { h1: '¿Cuántas casas llevas?', lead: 'O habitaciones, o plantas. Cuéntanos cómo es un día de cambio y te enseñamos Taskato Pro con tus horarios.', form: { company: 'Alojamiento o empresa', team: 'Personas en el equipo', crm: 'De dónde llegan las reservas', crmHint: 'p. ej. Airbnb, Booking, directas…', message: '¿Cuántas casas o habitaciones, y qué se os complica más?', waitlist: 'Quiero recibir novedades de Taskato Pro por correo. Es opcional y puedo darme de baja cuando quiera.' } },
  thanks: { h1: 'Apuntado', lead: 'Te hemos enviado una confirmación por correo. Te respondemos en uno o dos días laborables.', back: 'Volver a Taskato Pro' },
};

const en: ProText = {
  pages: {
    home: { title: 'Taskato Pro: cleaning, keys and check-in, in step', desc: 'For holiday homes and hotels: every check-out, clean and arrival has a time and a person. When one runs late, the rest moves with it.' },
    contact: { title: 'Try Taskato Pro', desc: 'We’re looking for the first places to try Taskato Pro. Tell us how many homes or rooms you run and who works with you.' },
    thanks: { title: 'Message received', desc: 'We’ve received your message about Taskato Pro.' },
  },
  nav: { day: 'One Saturday', does: 'What it does', faq: 'Questions', talk: 'Let’s talk', site: 'Taskato', siteOf: 'Taskato for estate agencies' },
  hero: { h1: ['Out by 11.', 'In from 3.'], lead: 'In between: cleaning, keys and welcomes. Taskato Pro gives each job to the right person and moves everything together when the time changes.', try: 'Try it with us', see: 'Watch a Saturday', soon: 'In the making. We’re looking for the first places.' },
  plan: {
    title: 'Guests leaving late?', move: 'Move the check-out time', out: 'Check-out', clean: 'Cleaning', prep: 'Keys and welcome', arrive: 'Guests in',
    live: { early: 'Ready at {t}, {n} minutes before the guests.', exact: 'Ready at {t}, just in time.', late: 'Ready at {t}: the guests would wait {n} minutes.', both: 'Even with two, ready at {t}. Better let the guests know.', add: 'Send Mark too', alone: 'Julia is enough', one: 'Julia', two: 'Julia and Mark' },
  },
  states: { g: 'Guests in', o: 'Leaving', c: 'Cleaning', r: 'Ready' }, house: '{name} House', houses: ['Lemon', 'Olive', 'Fig', 'Myrtle', 'Sage', 'Thyme', 'Laurel', 'Mint'], board: 'The eight houses at this hour', example: 'People and houses are examples.',
  hours: [
    { time: '8:10', h2: 'Everyone knows their part', p: 'Four check-outs, four arrivals. Each has its clean, its time and a name on it. Nobody has to ask “what am I doing today?”.', card: { title: 'Julia’s morning', rows: [['Check-out, Mint', '10:00'], ['Cleaning, Mint', '10:15'], ['Cleaning, Lemon', '11:15']] } },
    { time: '11:20', h2: 'They leave first, then we clean', p: 'At Sage House the guests are still inside. The clean is linked to the check-out and can’t be closed before it.', card: { title: 'Sage House', rows: [['Check-out', 'Running late', 'wait'], ['Cleaning, Mark', 'Waiting for check-out', 'wait']] } },
    { time: '12:40', h2: '“The tap is dripping”', p: 'Ellen runs the place, and today she’s cleaning too. She sees the tap, says so out loud and carries on. The job already has a house, a person and a time.', card: { title: 'Ellen dictates', quote: '“The bathroom tap at Fig is dripping, ask Mark to stop by before three”', rows: [['Fix the tap', 'Mark, 15:00', 'done']] } },
    { time: '15:10', h2: 'Whoever welcomes them knows it all', p: 'The address, where the keys are, how many are coming and when: it’s inside the task, not in a chat from three days ago.', card: { title: 'Check-in, Lemon House', rows: [['Guests', '4, arriving at 15:30'], ['Keys', 'Key box by the door'], ['Welcomed by', 'Mark']] } },
    { time: '22:00', h2: 'Eight houses, lights on', p: 'Ellen looks over the day in a minute: what got done, who did it and what’s left for tomorrow.', card: { title: 'Saturday', rows: [['Done', '16', 'done'], ['For tomorrow', '1']], note: 'People and houses are examples.' } },
  ],
  all: 'In a small place, whoever does check-in also <strong>makes breakfast</strong>. And whoever runs it will, if needed, <strong>pick up the vacuum</strong>. Taskato Pro doesn’t make you choose: the manager sees everything and <strong>has tasks of their own, like everyone else</strong>.',
  yours: {
    h2: 'Your name, your way', lead: 'We’re starting with hospitality. Other trades come next, each with the details it needs.', name: 'What’s your business called?', first: 'Harbour Homes', colour: 'Your colour', colours: ['Blue', 'Green', 'Violet', 'Ochre', 'Ink'], trade: 'What do you do?', today: 'Today', who: 'For you, 11:15', confirm: 'Done', later: 'Later',
    trades: [
      { name: 'Holiday homes', task: 'Clean and change the sheets', fields: [['House', 'Lemon'], ['Guests', '4'], ['Keys', 'Key box by the door']] },
      { name: 'Hotel', task: 'Get the room ready', fields: [['Room', '204'], ['Guest', 'The Taylors'], ['Department', 'Housekeeping']] },
      { name: 'Restaurant', task: 'Set the big table', fields: [['Table', '12'], ['Covers', '9'], ['Shift', 'Dinner']] },
      { name: 'Cleaning', task: 'Second floor offices', fields: [['Customer', 'Vega Studio'], ['Service', 'Deep clean'], ['Hours', '3']] },
      { name: 'Building work', task: 'Lay the floor', fields: [['Site', '8 High Street'], ['Phase', 'Finishes'], ['Materials', 'Tiles, 60 × 60']] },
      { name: 'Technical service', task: 'Check the boiler', fields: [['Customer', 'Sun Hostel'], ['Device', 'Gas boiler'], ['Priority', 'Urgent']] },
    ],
  },
  state: {
    h2: 'Where we are', lead: 'Taskato Pro isn’t open to everyone yet. This is what it already does, and what we’re building.',
    done: ['Already works', ['Tasks with a person, a time and alerts', 'Linked tasks: one waits for another, and they move together', 'Dictation in English, Spanish and Italian', 'Photos and notes on every task', 'Details to suit each trade', 'Your name, your logo and your colour', 'Web and iPhone']],
    doing: ['Being built', ['Tasks that create themselves from Airbnb and Booking reservations', 'A page for each house, with codes and keys', 'Fault reports with a photo', 'Android app']],
  },
  faq: {
    h2: 'Before you write',
    items: [
      ['Can I use it now?', 'Not on your own yet. We’re opening it one place at a time, starting with people who run holiday homes. Write to us and we’ll tell you when.'],
      ['How much does it cost?', 'There’s no price yet. You’ll know it before you start, never after.'],
      ['Do I have to change my booking software?', 'No. Taskato Pro doesn’t touch rates, bookings or payments. It looks after people’s work: who does what, where and when.'],
      ['How will bookings arrive?', 'Through the calendar link that Airbnb and Booking give each listing. We’re building it. Until then, tasks are created by hand, from a template or by dictating them.'],
      ['Do cleaners need a computer?', 'No, a phone is enough. They see their tasks for the day and close them with a tap.'],
      ['How is it different from Taskato?', 'Taskato is made for estate agencies. Taskato Pro takes the same idea to other businesses, with the details of each trade and your own brand.'],
    ],
  },
  end: { h2: 'Next Saturday, no rush', lead: 'Tell us how many homes or rooms you run. We’ll show it to you with yours.' },
  contact: { h1: 'How many homes do you run?', lead: 'Or rooms, or floors. Tell us what a changeover day looks like and we’ll show you Taskato Pro with your own times.', form: { company: 'Property or company', team: 'People on the team', crm: 'Where bookings come from', crmHint: 'e.g. Airbnb, Booking, direct…', message: 'How many homes or rooms, and what gets tricky?', waitlist: 'I’d like to receive news about Taskato Pro by email. It’s optional and I can unsubscribe whenever I like.' } },
  thanks: { h1: 'Noted', lead: 'We’ve sent you a confirmation by email. We’ll reply in one or two working days.', back: 'Back to Taskato Pro' },
};

const it: ProText = {
  pages: {
    home: { title: 'Taskato Pro: pulizie, chiavi e check-in in ordine', desc: 'Per case vacanza e hotel: ogni uscita, pulizia e arrivo ha un’ora e una persona. Se qualcosa ritarda, il resto si sposta di conseguenza.' },
    contact: { title: 'Prova Taskato Pro', desc: 'Cerchiamo le prime strutture per provare Taskato Pro. Raccontaci quante case o camere gestisci e chi lavora con te.' },
    thanks: { title: 'Messaggio ricevuto', desc: 'Abbiamo ricevuto il tuo messaggio su Taskato Pro.' },
  },
  nav: { day: 'Un sabato', does: 'Cosa fa', faq: 'Domande', talk: 'Parliamone', site: 'Taskato', siteOf: 'Taskato per agenzie immobiliari' },
  hero: { h1: ['Escono alle 11.', 'Entrano alle 15.'], lead: 'In mezzo ci sono pulizie, chiavi e accoglienza. Taskato Pro dà ogni lavoro alla persona giusta e sposta tutto insieme quando cambia l’orario.', try: 'Provalo con noi', see: 'Guarda un sabato', soon: 'In preparazione. Cerchiamo le prime strutture.' },
  plan: {
    title: 'Gli ospiti escono più tardi?', move: 'Sposta l’ora di uscita', out: 'Uscita', clean: 'Pulizia', prep: 'Chiavi e benvenuto', arrive: 'Arrivano',
    live: { early: 'Pronta alle {t}, {n} minuti prima degli ospiti.', exact: 'Pronta alle {t}, giusto in tempo.', late: 'Pronta alle {t}: gli ospiti aspetterebbero {n} minuti.', both: 'Anche in due, pronta alle {t}. Meglio avvisare gli ospiti.', add: 'Manda anche Marco', alone: 'Basta Giulia', one: 'Giulia', two: 'Giulia e Marco' },
  },
  states: { g: 'Ospiti', o: 'In uscita', c: 'Pulizia', r: 'Pronta' }, house: 'Casa {name}', houses: ['Limone', 'Olivo', 'Fico', 'Mirto', 'Salvia', 'Timo', 'Alloro', 'Menta'], board: 'Le otto case a quest’ora', example: 'Persone e case di esempio.',
  hours: [
    { time: '8:10', h2: 'Ognuno sa la sua parte', p: 'Quattro uscite e quattro arrivi. Ognuno ha la sua pulizia, un’ora e un nome. Nessuno chiede «e io cosa faccio?».', card: { title: 'La mattina di Giulia', rows: [['Uscita, Menta', '10:00'], ['Pulizia, Menta', '10:15'], ['Pulizia, Limone', '11:15']] } },
    { time: '11:20', h2: 'Prima escono, poi si pulisce', p: 'A Casa Salvia gli ospiti sono ancora dentro. La pulizia è collegata all’uscita e non si può chiudere prima del tempo.', card: { title: 'Casa Salvia', rows: [['Uscita', 'In ritardo', 'wait'], ['Pulizia, Marco', 'Aspetta l’uscita', 'wait']] } },
    { time: '12:40', h2: '«Il rubinetto perde»', p: 'Oggi Elena, che dirige, fa anche le pulizie. Vede il rubinetto, lo dice a voce e va avanti. L’attività ha già una casa, una persona e un’ora.', card: { title: 'Elena detta', quote: '«A Casa Fico perde il rubinetto del bagno, Marco passi prima delle tre»', rows: [['Riparare il rubinetto', 'Marco, 15:00', 'done']] } },
    { time: '15:10', h2: 'Chi accoglie sa già tutto', p: 'L’indirizzo, dove sono le chiavi, quanti arrivano e a che ora: è dentro l’attività, non in una chat di tre giorni fa.', card: { title: 'Check-in, Casa Limone', rows: [['Ospiti', '4, arrivano alle 15:30'], ['Chiavi', 'Cassetta accanto alla porta'], ['Accoglie', 'Marco']] } },
    { time: '22:00', h2: 'Otto case con la luce accesa', p: 'Elena guarda la giornata in un minuto: cosa è stato fatto, chi l’ha fatto e cosa resta per domani.', card: { title: 'Sabato', rows: [['Fatte', '16', 'done'], ['Per domani', '1']], note: 'Persone e case di esempio.' } },
  ],
  all: 'In una struttura piccola chi fa il check-in <strong>prepara anche la colazione</strong>. E chi dirige, se serve, <strong>prende in mano l’aspirapolvere</strong>. Taskato Pro non ti fa scegliere: chi dirige vede tutto e <strong>ha le sue attività, come gli altri</strong>.',
  yours: {
    h2: 'Con il tuo nome, a modo tuo', lead: 'Cominciamo dall’ospitalità. Gli altri mestieri vengono dopo, ognuno con i dati che gli servono.', name: 'Come si chiama la tua attività?', first: 'Case del Porto', colour: 'Il tuo colore', colours: ['Blu', 'Verde', 'Viola', 'Ocra', 'Inchiostro'], trade: 'Di cosa ti occupi?', today: 'Oggi', who: 'Per te, 11:15', confirm: 'Fatta', later: 'Più tardi',
    trades: [
      { name: 'Case vacanza', task: 'Pulire e cambiare le lenzuola', fields: [['Casa', 'Limone'], ['Ospiti', '4'], ['Chiavi', 'Cassetta accanto alla porta']] },
      { name: 'Hotel', task: 'Preparare la camera', fields: [['Camera', '204'], ['Ospite', 'Famiglia Conti'], ['Reparto', 'Piani']] },
      { name: 'Ristorante', task: 'Apparecchiare il tavolo grande', fields: [['Tavolo', '12'], ['Coperti', '9'], ['Turno', 'Cena']] },
      { name: 'Impresa di pulizie', task: 'Uffici del secondo piano', fields: [['Cliente', 'Studio Vega'], ['Servizio', 'A fondo'], ['Ore', '3']] },
      { name: 'Cantieri', task: 'Posare il pavimento', fields: [['Cantiere', 'Via Roma 8'], ['Fase', 'Finiture'], ['Materiali', 'Gres 60 × 60']] },
      { name: 'Assistenza tecnica', task: 'Controllare la caldaia', fields: [['Cliente', 'Ostello Sole'], ['Apparecchio', 'Caldaia a gas'], ['Priorità', 'Urgente']] },
    ],
  },
  state: {
    h2: 'A che punto siamo', lead: 'Taskato Pro non è ancora aperto a tutti. Ecco cosa fa già e cosa stiamo costruendo.',
    done: ['Funziona già', ['Attività con persona, ora e avvisi', 'Attività collegate: una aspetta l’altra e si spostano insieme', 'Dettatura in italiano, spagnolo e inglese', 'Foto e note su ogni attività', 'Dati su misura per ogni mestiere', 'Il tuo nome, il tuo logo e il tuo colore', 'Web e iPhone']],
    doing: ['In costruzione', ['Attività che nascono da sole dalle prenotazioni di Airbnb e Booking', 'Scheda di ogni casa, con codici e chiavi', 'Segnalazione dei guasti con foto', 'App per Android']],
  },
  faq: {
    h2: 'Prima di scriverci',
    items: [
      ['Posso già usarlo?', 'Non ancora da solo. Lo apriamo una struttura alla volta, a partire da chi gestisce case vacanza. Scrivici e ti diciamo quando.'],
      ['Quanto costa?', 'Non ha ancora un prezzo. Lo saprai prima di cominciare, mai dopo.'],
      ['Devo cambiare il gestionale delle prenotazioni?', 'No. Taskato Pro non tocca prezzi, prenotazioni né pagamenti. Si occupa del lavoro delle persone: chi fa cosa, dove e a che ora.'],
      ['Come arriveranno le prenotazioni?', 'Con il link del calendario che Airbnb e Booking danno a ogni annuncio. Lo stiamo costruendo. Intanto le attività si creano a mano, da un modello o dettandole.'],
      ['Chi pulisce ha bisogno di un computer?', 'No, basta il telefono. Vede le sue attività del giorno e le chiude con un tocco.'],
      ['In cosa è diverso da Taskato?', 'Taskato è fatto per le agenzie immobiliari. Taskato Pro porta la stessa idea in altre aziende, con i dati di ogni mestiere e con il tuo marchio.'],
    ],
  },
  end: { h2: 'Sabato prossimo, senza correre', lead: 'Raccontaci quante case o camere gestisci. Te lo mostriamo con le tue.' },
  contact: { h1: 'Quante case gestisci?', lead: 'O camere, o piani. Raccontaci com’è un giorno di cambio e ti mostriamo Taskato Pro con i tuoi orari.', form: { company: 'Struttura o azienda', team: 'Persone nel team', crm: 'Da dove arrivano le prenotazioni', crmHint: 'es. Airbnb, Booking, dirette…', message: 'Quante case o camere, e cosa vi complica di più la giornata?', waitlist: 'Voglio ricevere novità su Taskato Pro per email. È facoltativo e posso cancellarmi quando voglio.' } },
  thanks: { h1: 'Segnato', lead: 'Ti abbiamo mandato una conferma per email. Ti rispondiamo entro uno o due giorni lavorativi.', back: 'Torna a Taskato Pro' },
};

export const PRO_TEXT: Record<ProLang, ProText> = { es, en, it };
