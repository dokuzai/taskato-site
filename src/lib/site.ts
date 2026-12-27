// Central site data. Edit here, not in every page.
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, ''); // '' or '/taskato-site'

/** Internal URL helper: u('/precios/') -> '/taskato-site/precios/' */
export const u = (p: string) => `${BASE}${p.startsWith('/') ? p : '/' + p}`;
/** Image helper */
export const img = (n: string) => `${BASE}/img/${n}`;

/** The product itself: sign in, ask for access, the Android app. */
const APP = 'https://taskato-app.vercel.app';
export const LINKS = { login: `${APP}/login`, access: `${APP}/alta`, android: `${APP}/taskato.apk`, mcp: `${APP}/api/mcp` };

export const SITE = {
  name: 'Taskato',
  tagline: 'Lo dices. Se hace.',
  company: 'DOKUZ AI FZCO',
  email: 'gert@dokuz.ai',
  origin: import.meta.env.SITE ?? 'http://localhost:4321',
  year: new Date().getFullYear(), // build year; the site is rebuilt on every deploy
  // Spain and Latin America are both main markets: one Spanish site, neutral wording.
  locales: ['es_ES', 'es_MX', 'es_CO', 'es_AR', 'es_CL', 'es_PE', 'es_419'],
};

/** GA4 Measurement ID (G-XXXXXXX). Empty = no analytics and no cookie banner. Set PUBLIC_GA_ID in Vercel. */
export const GA_ID: string = import.meta.env.PUBLIC_GA_ID ?? '';

export const mailto = (subject = 'Quiero saber más de Taskato', body = '') =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}${body ? '&body=' + encodeURIComponent(body) : ''}`;

export const CONTACT_BODY = `Hola,

Me gustaría ver Taskato con mi equipo.

Nombre:
Agencia:
Ciudad y país:
Personas en el equipo:

Gracias.`;

export type PageInfo = { path: string; title: string; desc: string; legal?: boolean };

export const PAGES: PageInfo[] = [
  { path: '/', title: 'Taskato: lo dices y se hace. Tareas por voz para inmobiliarias', desc: 'El responsable dicta, cada agente recibe su tarea y Taskato la sigue hasta que está hecha. Para agencias y redes inmobiliarias. Gratis para siempre.' },
  { path: '/producto/', title: 'Qué hace Taskato', desc: 'Tareas dictadas, citas con ruta, avisos, planes de acción, cartera y cumplimiento por oficina: todo lo que hace Taskato para una agencia inmobiliaria.' },
  { path: '/precios/', title: 'Precios', desc: 'Taskato es gratis para siempre. Las funciones de inteligencia artificial cuestan 20 € al mes por persona.' },
  { path: '/faq/', title: 'Preguntas frecuentes', desc: 'Cómo se empieza, qué es gratis, qué hace la inteligencia artificial, dónde funciona Taskato y qué pasa con los datos.' },
  { path: '/seguridad/', title: 'Seguridad y privacidad', desc: 'Quién ve cada tarea, dónde se guardan los datos, cuánto dura una nota de voz y qué proveedores intervienen.' },
  { path: '/demo/', title: 'Habla con nosotros', desc: 'Cuéntanos cómo trabaja tu agencia y te enseñamos Taskato con un equipo como el tuyo.' },
  { path: '/sobre-nosotros/', title: 'Sobre nosotros', desc: 'Taskato es un producto de DOKUZ AI FZCO.' },
  { path: '/legal/aviso-legal/', title: 'Aviso legal (borrador)', desc: 'Borrador de aviso legal. Requiere revisión jurídica.', legal: true },
  { path: '/legal/privacidad/', title: 'Política de privacidad (borrador)', desc: 'Borrador de política de privacidad. Requiere revisión jurídica.', legal: true },
  { path: '/legal/cookies/', title: 'Política de cookies (borrador)', desc: 'Borrador de política de cookies. Requiere revisión jurídica.', legal: true },
  { path: '/legal/terminos/', title: 'Términos y condiciones (borrador)', desc: 'Borrador de términos y condiciones. Requiere revisión jurídica.', legal: true },
  { path: '/legal/privacidad-app/', title: 'Privacidad de la app Taskato (borrador)', desc: 'Qué datos usan las apps Taskato para iPhone y Android, para qué y con quién. Requiere revisión jurídica.', legal: true },
  { path: '/ayuda/', title: 'Ayuda de Taskato', desc: 'Cómo entrar, probar la demo, dictar tareas y eliminar tu cuenta en Taskato.' },
  { path: '/eliminar-cuenta/', title: 'Eliminar tu cuenta de Taskato', desc: 'Cómo pedir que eliminemos tu cuenta de Taskato y qué datos se borran.' },
];
