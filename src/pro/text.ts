// Every word of the Taskato Pro pages. Spanish sets the shape; tests/pro.test.ts checks the others.
import type { ProLang } from './routes.ts';

type Row = [what: string, detail: string, tone?: 'wait' | 'done'];
type Hour = { time: string; h2: string; p: string; card: { title: string; quote?: string; rows: Row[]; note?: string };
  /** A page of the notebook: what she writes, the task it becomes, and who or when; `ask`: still to be chosen. */
  page?: { title: string; shoot: string; again: string; lines: [hand: string, task: string, detail: string, tone?: 'ask'][] } };
type Job = { name: string; task: string; fields: [string, string][] };

export type ProText = {
  pages: Record<'home' | 'contact' | 'thanks', { title: string; desc: string }>;
  nav: { day: string; does: string; faq: string; talk: string; site: string; siteOf: string };
  hero: { h1: [string, string]; lead: string; try: string; see: string; soon: string };
  plan: {
    title: string; move: string; out: string; clean: string; prep: string; arrive: string;
    live: { early: string; exact: string; late: string; both: string; add: string; alone: string; one: string; two: string };
  };
  /** The day under the visitor's finger. `crew`: whoever cleans, welcomes, runs the place, and cleans too. */
  dial: { title: string; hour: string; play: string; pause: string; counts: Record<'g' | 'o' | 'c' | 'r', string>; tips: Record<'g' | 'o' | 'c' | 'r', string> };
  crew: [string, string, string, string];
  /** The places by name, or one name with its number; without it, the number on the door. */
  place?: string[];
  hours: [Hour, Hour, Hour, Hour, Hour, Hour];
  all: string;
  /** Real screens of the app (the second waits for PHOTO): who holds the phone, what they see, and what the picture shows. */
  screens: { h2: string; lead: string; items: [who: string, what: string, alt: string][] };
  yours: { h2: string; lead: string; name: string; first: string; sign: string; colour: string; colours: string[]; trade: string; /** For whoever does something else, and the page where they say it. */ other: string; otherAsk: { h1: string; lead: string; company: string; crm: string; crmHint: string; message: string }; today: string; who: string; confirm: string; later: string; trades: Job[] };
  state: { h2: string; lead: string; done: [string, string[]]; trying: [string, string[]]; doing: [string, string[]]; photo: string };
  price: { h2: string; lead: string; label: string; month: string; free: string; paid: string; big: string; bigNote: string; notes: string };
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
    live: { early: 'Listo a las {t}, {n} minutos antes de los huéspedes.', exact: 'Listo a las {t}, justo a tiempo.', late: 'Listo a las {t}: los huéspedes esperarían {n} minutos.', both: 'Ni entre dos: listo a las {t}. Mejor avisar a los huéspedes.', add: 'Que vaya también Marco', alone: 'Solo Julia', one: 'Julia', two: 'Julia y Marco' },
  },
  dial: {
    title: 'Mueve el sábado', hour: 'Hora del día', play: 'Que pase el día', pause: 'Pausa',
    counts: { g: 'con huéspedes', o: 'salen hoy', c: 'en limpieza', r: 'listos' },
    tips: { g: 'Con huéspedes', o: 'Salen a las {t}', c: '{who} limpia. Listo a las {t}', r: 'Listo. Llegan a las {t}' },
  },
  crew: ['Julia', 'Marco', 'Elena', 'Sara'],
  hours: [
    { time: '8:10', h2: 'Cada uno sabe lo suyo', p: 'Cuatro salidas y cuatro llegadas. Mientras Marco sirve el desayuno, cada trabajo del día ya tiene una hora y un nombre.', card: { title: 'La mañana de Marco', rows: [['Desayuno', '8:00'], ['Recepción', '10:30'], ['Entrega de llaves, 102', '14:30']] } },
    { time: '11:20', h2: 'Primero salen, luego se limpia', p: 'En el 204 han pedido salir más tarde. Mueve la salida: la limpieza y las llaves van detrás.', card: { title: 'Apartamento 204', rows: [] } },
    { time: '12:40', h2: '«El grifo gotea»', p: 'Elena dirige, y hoy también limpia. Ve el grifo del 303, lo dice en voz alta y sigue con lo suyo. A Marco le llega abajo.', card: { title: 'Elena dicta', quote: '«En el 303 gotea el grifo del baño, que pase Marco antes de las tres»', rows: [['Arreglar el grifo, 303', 'Marco, 14:00', 'done']] } },
    { time: '15:10', h2: 'Quien recibe ya lo sabe todo', p: 'Cuántos son, dónde están las llaves y si el apartamento está listo: está dentro de la tarea, no en un chat de hace tres días.', card: { title: 'Check-in, 204', rows: [['Huéspedes', '2, llegan a las 15:00'], ['Llaves', 'Panel de recepción'], ['Recibe', 'Marco']] } },
    { time: '18:40', h2: 'Una página, cuatro tareas', p: 'A Elena le gusta apuntar en el cuaderno. Le hace una foto a la página, y cada línea se convierte en una tarea que revisa antes de enviarla.', card: { title: 'Para el domingo', rows: [] },
      page: { title: 'Para el domingo', shoot: 'Haz la foto', again: 'Volver al cuaderno', lines: [['102 bombilla del baño, Marco', 'Cambiar la bombilla, 102', 'Marco'], ['201 cuna a las 16, Julia', 'Llevar la cuna, 201', 'Julia, 16:00'], ['recoger sábanas, Sara', 'Recoger las sábanas', 'Sara'], ['comprar café', 'Comprar café', '¿Quién?', 'ask']] } },
    { time: '22:00', h2: 'Todas las luces encendidas', p: 'Elena sube a la terraza y mira el día en un minuto: qué se ha hecho, quién lo ha hecho y qué queda para mañana.', card: { title: 'Sábado', rows: [['Hechas', '16', 'done'], ['Para mañana', '4']], note: 'Personas y apartamentos de ejemplo.' } },
  ],
  all: 'En un alojamiento pequeño, quien hace el check-in también <strong>prepara el desayuno</strong>. Y quien dirige, si hace falta, <strong>coge la aspiradora</strong>. Taskato Pro no te obliga a elegir: quien dirige lo ve todo y <strong>tiene sus tareas, como los demás</strong>.',
  screens: { h2: 'Así es por dentro', lead: 'Pantallas de la versión en pruebas, con datos de ejemplo. Es una web: se abre en el móvil, sin instalar nada.', items: [
    ['Elena', 've el sábado entero: quién sale, quién entra y quién se encarga.', 'Pantalla de apartamentos: el sábado, con las salidas, las limpiezas y las llegadas de cada apartamento y quién hace cada una.'],
    ['Elena', 'revisa lo que ha salido de la foto antes de crearlo.', 'Pantalla de revisión: cuatro tareas leídas de la página, cada una con su persona, su día y su apartamento.'],
    ['Marco', 'encuentra las llaves del 204 dentro de la tarea, y sabe qué viene después.', 'Pantalla de tareas: el check-out del apartamento 204, con dónde están las llaves y la limpieza que espera a que termine.'],
    ['Quien limpia', 'marca la lista del 204 y acaba con una foto.', 'Pantalla de tareas: la limpieza del apartamento 204, con seis de ocho puntos de la lista ya marcados.'],
  ] },
  yours: {
    h2: 'Con tu nombre, a tu manera', lead: 'Tu nombre y tu color en la app, y en cada tarea los datos de tu oficio.', name: 'Cómo se llama tu negocio', first: 'Casas del Puerto', sign: 'Escríbelo y mira la azotea.', colour: 'Tu color', colours: ['Azul', 'Verde', 'Violeta', 'Ocre', 'Tinta'], trade: '¿A qué te dedicas?', other: 'Otro', otherAsk: { h1: '¿A qué te dedicas?', lead: 'Una tienda, una clínica, una flota: si hay personas, lugares y horas, nos interesa. Cuéntanos cómo es un día y vemos si Taskato Pro te sirve.', company: 'Negocio o empresa', crm: 'Cómo repartes hoy el trabajo', crmHint: 'p. ej. WhatsApp, Excel, papel…', message: '¿Qué hace cada uno en un día normal, y qué se os complica más?' }, today: 'Hoy', who: 'Para ti, 11:15', confirm: 'Hecha', later: 'Más tarde',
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
    h2: 'En qué punto estamos', lead: 'Taskato Pro todavía no está abierto a todo el mundo. Lo que está en pruebas ya está hecho, pero aún no lo hemos usado con reservas de verdad.',
    done: ['Ya funciona', ['Tareas con persona, hora y avisos', 'Tareas enlazadas: una espera a otra y se mueven juntas', 'Dictado en español, inglés e italiano', 'Fotos y notas en cada tarea', 'Datos a medida de cada oficio', 'Tu nombre, tu logotipo y tu color', 'Web y iPhone']],
    trying: ['En pruebas', ['Tareas que nacen solas de las reservas de Airbnb y Booking', 'Trabajo repartido entre el equipo, según quién está libre', 'Ficha de cada casa, con horarios, llaves y códigos', 'Lista de limpieza de cada casa, con foto final', 'Aviso de averías desde la tarea', 'Dictado en griego y albanés']],
    doing: ['En construcción', ['Llaves y averías en la app de iPhone', 'App para Android']],
    photo: 'Tareas a partir de una foto del cuaderno',
  },
  price: { h2: 'Un precio por negocio, no por persona', lead: 'Quien limpia, quien recibe y quien dirige entran todos en el mismo precio. Aún no se paga desde aquí: abrimos negocio a negocio, y se empieza escribiéndonos.', label: 'Apartamentos que llevas', month: 'al mes', free: 'Un apartamento con sus reservas y hasta {people} personas. Con {ai} usos de la IA al mes por persona.', paid: 'Hasta {flats} apartamentos y {people} personas. Con {ai} usos de la IA al mes para todo el equipo.', big: 'Hablemos', bigNote: 'Más de {flats} apartamentos, o una app solo con tu marca: te hacemos un presupuesto.', notes: 'IVA no incluido. 30 días de prueba con todo, sin tarjeta. Si pagas el año, dos meses de regalo.' },
  faq: {
    h2: 'Antes de escribirnos',
    items: [
      ['¿Puedo usarlo ya?', 'Todavía no por tu cuenta. Lo abrimos alojamiento por alojamiento, empezando por quien lleva apartamentos turísticos. Escríbenos y te decimos cuándo.'],
      ['¿Cuánto cuesta?', 'Con un apartamento y hasta 5 personas, nada. Hasta 15 apartamentos y 10 personas, 49 € al mes; hasta 40 y 30 personas, 99 €. IVA no incluido. Hay 30 días de prueba sin tarjeta y, si pagas el año, dos meses de regalo. Aún no se paga desde la web: escríbenos y empezamos contigo.'],
      ['¿Tengo que cambiar mi programa de reservas?', 'No. Taskato Pro no toca precios, reservas ni pagos. Se ocupa del trabajo de las personas: quién hace qué, dónde y a qué hora.'],
      ['¿Cómo llegarán las reservas?', 'Con el enlace de calendario que Airbnb y Booking dan a cada anuncio, sin intermediarios. Trae las fechas y las cancelaciones, no los nombres: esos los añades tú, o pegas el correo de confirmación. Lo estamos probando.'],
      ['¿Quién ve las llaves y los códigos?', 'Quien dirige, y quien ha aceptado la tarea, solo desde 24 horas antes. Nadie más.'],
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
    live: { early: 'Ready at {t}, {n} minutes before the guests.', exact: 'Ready at {t}, just in time.', late: 'Ready at {t}: the guests would wait {n} minutes.', both: 'Even with two, ready at {t}. Better let the guests know.', add: 'Send Mark too', alone: 'Just Julia', one: 'Julia', two: 'Julia and Mark' },
  },
  dial: {
    title: 'Drag the Saturday', hour: 'Time of day', play: 'Let the day run', pause: 'Pause',
    counts: { g: 'with guests', o: 'leaving today', c: 'being cleaned', r: 'ready' },
    tips: { g: 'Guests in', o: 'Leaving at {t}', c: '{who} is cleaning. Ready at {t}', r: 'Ready. Guests at {t}' },
  },
  crew: ['Julia', 'Mark', 'Ellen', 'Sara'],
  hours: [
    { time: '8:10', h2: 'Everyone knows their part', p: 'Four check-outs and four check-ins. While Mark serves breakfast, every job of the day already has a time and a name.', card: { title: 'Mark’s morning', rows: [['Breakfast', '8:00'], ['Front desk', '10:30'], ['Hand over keys, 102', '14:30']] } },
    { time: '11:20', h2: 'They leave first, then we clean', p: 'Flat 204 asked to leave later. Move the check-out: the cleaning and the keys follow.', card: { title: 'Flat 204', rows: [] } },
    { time: '12:40', h2: '“The tap is dripping”', p: 'Ellen runs the place, and today she’s cleaning too. She sees the tap in 303, says so out loud and carries on. Mark gets it downstairs.', card: { title: 'Ellen dictates', quote: '“The bathroom tap in 303 is dripping, ask Mark to stop by before three”', rows: [['Fix the tap, 303', 'Mark, 14:00', 'done']] } },
    { time: '15:10', h2: 'Whoever welcomes them knows it all', p: 'How many they are, where the keys are and whether the flat is ready: it’s inside the task, not in a chat from three days ago.', card: { title: 'Check-in, 204', rows: [['Guests', '2, arriving at 15:00'], ['Keys', 'Board at the desk'], ['Welcomed by', 'Mark']] } },
    { time: '18:40', h2: 'One page, four tasks', p: 'Ellen likes to write things down in her notebook. She takes a photo of the page, and each line becomes a task she checks before sending it.', card: { title: 'For Sunday', rows: [] },
      page: { title: 'For Sunday', shoot: 'Take the photo', again: 'Back to the notebook', lines: [['102 bathroom bulb, Mark', 'Change the bulb, 102', 'Mark'], ['201 cot by 4 pm, Julia', 'Bring the cot, 201', 'Julia, 16:00'], ['pick up sheets, Sara', 'Pick up the sheets', 'Sara'], ['buy coffee', 'Buy coffee', 'Who?', 'ask']] } },
    { time: '22:00', h2: 'Every light is on', p: 'Ellen goes up to the roof and looks over the day in a minute: what got done, who did it and what’s left for tomorrow.', card: { title: 'Saturday', rows: [['Done', '16', 'done'], ['For tomorrow', '4']], note: 'People and flats are examples.' } },
  ],
  all: 'In a small place, whoever does check-in also <strong>makes breakfast</strong>. And whoever runs it will, if needed, <strong>pick up the vacuum</strong>. Taskato Pro doesn’t make you choose: the manager sees everything and <strong>has tasks of their own, like everyone else</strong>.',
  screens: { h2: 'This is the inside', lead: 'Screens from the version being tested, with sample data. It’s a website: it opens on the phone, with nothing to install.', items: [
    ['Ellen', 'sees the whole Saturday: who leaves, who arrives and who takes care of it.', 'Apartments screen: Saturday, with the check-outs, cleaning and arrivals of each flat and who does each one.'],
    ['Ellen', 'checks what came out of the photo before creating it.', 'Review screen: four tasks read from the page, each with its person, day and flat.'],
    ['Mark', 'finds the keys to 204 inside the task, and knows what comes next.', 'Tasks screen: the check-out of flat 204, with where the keys are and the cleaning that waits for it.'],
    ['Whoever cleans', 'ticks off the list for 204 and ends with a photo.', 'Tasks screen: the cleaning of flat 204, with six of the eight points on the list ticked.'],
  ] },
  yours: {
    h2: 'Your name, your way', lead: 'Your name and colour on the app, and the details of your trade on every task.', name: 'What’s your business called?', first: 'Harbour Homes', sign: 'Type it and look at the roof.', colour: 'Your colour', colours: ['Blue', 'Green', 'Violet', 'Ochre', 'Ink'], trade: 'What do you do?', other: 'Something else', otherAsk: { h1: 'What do you do?', lead: 'A shop, a clinic, a fleet: if there are people, places and times, we’re interested. Tell us what a day looks like and we’ll see whether Taskato Pro suits you.', company: 'Business or company', crm: 'How you share out work today', crmHint: 'e.g. WhatsApp, Excel, paper…', message: 'What does everyone do on a normal day, and what gets tricky?' }, today: 'Today', who: 'For you, 11:15', confirm: 'Done', later: 'Later',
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
    h2: 'Where we are', lead: 'Taskato Pro isn’t open to everyone yet. What’s being tested is built, but we haven’t used it with real bookings yet.',
    done: ['Already works', ['Tasks with a person, a time and alerts', 'Linked tasks: one waits for another, and they move together', 'Dictation in English, Spanish and Italian', 'Photos and notes on every task', 'Details to suit each trade', 'Your name, your logo and your colour', 'Web and iPhone']],
    trying: ['Being tested', ['Tasks that create themselves from Airbnb and Booking reservations', 'Work shared out across the team, by who is free', 'A page for each house, with times, keys and codes', 'A cleaning checklist for each house, with a final photo', 'Fault reports from inside the task', 'Dictation in Greek and Albanian']],
    doing: ['Being built', ['Keys and faults in the iPhone app', 'Android app']],
    photo: 'Tasks from a photo of the notebook',
  },
  price: { h2: 'One price for the business, not for each person', lead: 'Whoever cleans, welcomes and manages all come under the same price. You can’t pay here yet: we’re opening one business at a time, and it starts with a message.', label: 'Flats you look after', month: 'a month', free: 'One flat with its bookings and up to {people} people. With {ai} uses of AI a month each.', paid: 'Up to {flats} flats and {people} people. With {ai} uses of AI a month for the whole team.', big: 'Let’s talk', bigNote: 'More than {flats} flats, or an app under your brand alone: we’ll send you a quote.', notes: 'VAT not included. 30-day trial with everything, no card. Pay for the year and two months are on us.' },
  faq: {
    h2: 'Before you write',
    items: [
      ['Can I use it now?', 'Not on your own yet. We’re opening it one place at a time, starting with people who run holiday homes. Write to us and we’ll tell you when.'],
      ['How much does it cost?', 'With one flat and up to 5 people, nothing. Up to 15 flats and 10 people, €49 a month; up to 40 flats and 30 people, €99. VAT not included. There’s a 30-day trial with no card, and two months are on us if you pay for the year. You can’t pay on the website yet: write to us and we’ll get you started.'],
      ['Do I have to change my booking software?', 'No. Taskato Pro doesn’t touch rates, bookings or payments. It looks after people’s work: who does what, where and when.'],
      ['How will bookings arrive?', 'Through the calendar link that Airbnb and Booking give each listing, with nobody in between. It brings dates and cancellations, not names: you add those, or paste the confirmation email. We’re testing it.'],
      ['Who can see keys and codes?', 'Whoever runs the place, and the person who accepted the task, only from 24 hours before. Nobody else.'],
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
    live: { early: 'Pronto alle {t}, {n} minuti prima degli ospiti.', exact: 'Pronto alle {t}, giusto in tempo.', late: 'Pronto alle {t}: gli ospiti aspetterebbero {n} minuti.', both: 'Anche in due, pronto alle {t}. Meglio avvisare gli ospiti.', add: 'Manda anche Marco', alone: 'Solo Giulia', one: 'Giulia', two: 'Giulia e Marco' },
  },
  dial: {
    title: 'Trascina il sabato', hour: 'Ora del giorno', play: 'Fai scorrere il giorno', pause: 'Pausa',
    counts: { g: 'con ospiti', o: 'in uscita', c: 'in pulizia', r: 'pronti' },
    tips: { g: 'Con ospiti', o: 'Escono alle {t}', c: '{who} pulisce. Pronto alle {t}', r: 'Pronto. Arrivano alle {t}' },
  },
  crew: ['Giulia', 'Marco', 'Elena', 'Sara'],
  hours: [
    { time: '8:10', h2: 'Ognuno sa la sua parte', p: 'Quattro uscite e quattro arrivi. Mentre Marco serve la colazione, ogni lavoro del giorno ha già un’ora e un nome.', card: { title: 'La mattina di Marco', rows: [['Colazione', '8:00'], ['Reception', '10:30'], ['Consegna chiavi, 102', '14:30']] } },
    { time: '11:20', h2: 'Prima escono, poi si pulisce', p: 'Al 204 hanno chiesto di uscire più tardi. Sposta l’uscita: la pulizia e le chiavi vanno dietro.', card: { title: 'Appartamento 204', rows: [] } },
    { time: '12:40', h2: '«Il rubinetto perde»', p: 'Elena dirige, e oggi fa anche le pulizie. Vede il rubinetto del 303, lo dice a voce e va avanti. A Marco arriva al piano terra.', card: { title: 'Elena detta', quote: '«Al 303 perde il rubinetto del bagno, Marco passi prima delle tre»', rows: [['Riparare il rubinetto, 303', 'Marco, 14:00', 'done']] } },
    { time: '15:10', h2: 'Chi accoglie sa già tutto', p: 'Quanti sono, dove sono le chiavi e se l’appartamento è pronto: è dentro l’attività, non in una chat di tre giorni fa.', card: { title: 'Check-in, 204', rows: [['Ospiti', '2, arrivano alle 15:00'], ['Chiavi', 'Bacheca della reception'], ['Accoglie', 'Marco']] } },
    { time: '18:40', h2: 'Una pagina, quattro attività', p: 'A Elena piace scrivere sul quaderno. Fotografa la pagina, e ogni riga diventa un’attività che controlla prima di inviarla.', card: { title: 'Per domenica', rows: [] },
      page: { title: 'Per domenica', shoot: 'Scatta la foto', again: 'Torna al quaderno', lines: [['102 lampadina bagno, Marco', 'Cambiare la lampadina, 102', 'Marco'], ['201 culla alle 16, Giulia', 'Portare la culla, 201', 'Giulia, 16:00'], ['ritirare lenzuola, Sara', 'Ritirare le lenzuola', 'Sara'], ['comprare caffè', 'Comprare il caffè', 'Chi?', 'ask']] } },
    { time: '22:00', h2: 'Tutte le luci accese', p: 'Elena sale in terrazza e guarda la giornata in un minuto: cosa è stato fatto, chi l’ha fatto e cosa resta per domani.', card: { title: 'Sabato', rows: [['Fatte', '16', 'done'], ['Per domani', '4']], note: 'Persone e appartamenti di esempio.' } },
  ],
  all: 'In una struttura piccola chi fa il check-in <strong>prepara anche la colazione</strong>. E chi dirige, se serve, <strong>prende in mano l’aspirapolvere</strong>. Taskato Pro non ti fa scegliere: chi dirige vede tutto e <strong>ha le sue attività, come gli altri</strong>.',
  screens: { h2: 'Dentro è così', lead: 'Schermate della versione in prova, con dati di esempio. È un sito: si apre dal telefono, senza installare nulla.', items: [
    ['Elena', 'vede il sabato intero: chi esce, chi entra e chi se ne occupa.', 'Schermata degli appartamenti: il sabato, con le uscite, le pulizie e gli arrivi di ogni appartamento e chi se ne occupa.'],
    ['Elena', 'controlla quello che è uscito dalla foto prima di crearlo.', 'Schermata di controllo: quattro attività lette dalla pagina, ognuna con persona, giorno e appartamento.'],
    ['Marco', 'trova le chiavi del 204 dentro l’attività, e sa cosa viene dopo.', 'Schermata delle attività: il check-out dell’appartamento 204, con il posto delle chiavi e la pulizia che aspetta.'],
    ['Chi pulisce', 'spunta la lista del 204 e chiude con una foto.', 'Schermata delle attività: la pulizia dell’appartamento 204, con sei punti su otto della lista già spuntati.'],
  ] },
  yours: {
    h2: 'Con il tuo nome, a modo tuo', lead: 'Il tuo nome e il tuo colore sull’app, e in ogni attività i dati del tuo mestiere.', name: 'Come si chiama la tua attività?', first: 'Case del Porto', sign: 'Scrivilo e guarda il tetto.', colour: 'Il tuo colore', colours: ['Blu', 'Verde', 'Viola', 'Ocra', 'Inchiostro'], trade: 'Di cosa ti occupi?', other: 'Altro', otherAsk: { h1: 'Di cosa ti occupi?', lead: 'Un negozio, uno studio, una flotta: se ci sono persone, luoghi e orari, ci interessa. Raccontaci com’è una giornata e vediamo se Taskato Pro fa per te.', company: 'Attività o azienda', crm: 'Come dividi il lavoro oggi', crmHint: 'es. WhatsApp, Excel, carta…', message: 'Cosa fa ognuno in una giornata normale, e cosa vi complica di più il lavoro?' }, today: 'Oggi', who: 'Per te, 11:15', confirm: 'Fatta', later: 'Più tardi',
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
    h2: 'A che punto siamo', lead: 'Taskato Pro non è ancora aperto a tutti. Quello che è in prova è già fatto, ma non l’abbiamo ancora usato con prenotazioni vere.',
    done: ['Funziona già', ['Attività con persona, ora e avvisi', 'Attività collegate: una aspetta l’altra e si spostano insieme', 'Dettatura in italiano, spagnolo e inglese', 'Foto e note su ogni attività', 'Dati su misura per ogni mestiere', 'Il tuo nome, il tuo logo e il tuo colore', 'Web e iPhone']],
    trying: ['In prova', ['Attività che nascono da sole dalle prenotazioni di Airbnb e Booking', 'Lavoro diviso tra il team, secondo chi è libero', 'Scheda di ogni casa, con orari, chiavi e codici', 'Lista delle pulizie di ogni casa, con foto finale', 'Segnalazione dei guasti dall’attività', 'Dettatura in greco e albanese']],
    doing: ['In costruzione', ['Chiavi e guasti nell’app per iPhone', 'App per Android']],
    photo: 'Attività da una foto del quaderno',
  },
  price: { h2: 'Un prezzo per struttura, non a persona', lead: 'Chi pulisce, chi accoglie e chi dirige rientrano tutti nello stesso prezzo. Da qui non si paga ancora: apriamo una struttura alla volta, e si comincia scrivendoci.', label: 'Appartamenti che gestisci', month: 'al mese', free: 'Un appartamento con le sue prenotazioni e fino a {people} persone. Con {ai} usi dell’IA al mese a persona.', paid: 'Fino a {flats} appartamenti e {people} persone. Con {ai} usi dell’IA al mese per tutto il team.', big: 'Parliamone', bigNote: 'Più di {flats} appartamenti, o un’app solo con il tuo marchio: ti facciamo un preventivo.', notes: 'IVA esclusa. 30 giorni di prova con tutto, senza carta. Se paghi l’anno, due mesi in regalo.' },
  faq: {
    h2: 'Prima di scriverci',
    items: [
      ['Posso già usarlo?', 'Non ancora da solo. Lo apriamo una struttura alla volta, a partire da chi gestisce case vacanza. Scrivici e ti diciamo quando.'],
      ['Quanto costa?', 'Con un appartamento e fino a 5 persone, niente. Fino a 15 appartamenti e 10 persone, 49 € al mese; fino a 40 e 30 persone, 99 €. IVA esclusa. Ci sono 30 giorni di prova senza carta e, se paghi l’anno, due mesi in regalo. Dal sito non si paga ancora: scrivici e cominciamo insieme.'],
      ['Devo cambiare il gestionale delle prenotazioni?', 'No. Taskato Pro non tocca prezzi, prenotazioni né pagamenti. Si occupa del lavoro delle persone: chi fa cosa, dove e a che ora.'],
      ['Come arriveranno le prenotazioni?', 'Con il link del calendario che Airbnb e Booking danno a ogni annuncio, senza intermediari. Porta le date e le cancellazioni, non i nomi: quelli li aggiungi tu, o incolli l’email di conferma. Lo stiamo provando.'],
      ['Chi vede le chiavi e i codici?', 'Chi dirige, e chi ha accettato l’attività, solo da 24 ore prima. Nessun altro.'],
      ['Chi pulisce ha bisogno di un computer?', 'No, basta il telefono. Vede le sue attività del giorno e le chiude con un tocco.'],
      ['In cosa è diverso da Taskato?', 'Taskato è fatto per le agenzie immobiliari. Taskato Pro porta la stessa idea in altre aziende, con i dati di ogni mestiere e con il tuo marchio.'],
    ],
  },
  end: { h2: 'Sabato prossimo, senza correre', lead: 'Raccontaci quante case o camere gestisci. Te lo mostriamo con le tue.' },
  contact: { h1: 'Quante case gestisci?', lead: 'O camere, o piani. Raccontaci com’è un giorno di cambio e ti mostriamo Taskato Pro con i tuoi orari.', form: { company: 'Struttura o azienda', team: 'Persone nel team', crm: 'Da dove arrivano le prenotazioni', crmHint: 'es. Airbnb, Booking, dirette…', message: 'Quante case o camere, e cosa vi complica di più la giornata?', waitlist: 'Voglio ricevere novità su Taskato Pro per email. È facoltativo e posso cancellarmi quando voglio.' } },
  thanks: { h1: 'Segnato', lead: 'Ti abbiamo mandato una conferma per email. Ti rispondiamo entro uno o due giorni lavorativi.', back: 'Torna a Taskato Pro' },
};

export const PRO_TEXT: Record<ProLang, ProText> = { es, en, it };
