# Taskato, sitio web

Sitio web público (en **español, inglés, italiano, turco, árabe, ruso, griego y albanés**) de **Taskato**, la app de tareas para inmobiliarias. Titular y responsable de los datos: Gert Meleqi (`SITE.owner` en `src/lib/site.ts`). La app está en `app.taskato.eu`; el acceso se pide en `/alta` y se revisa a mano.

Stack: [Astro 7](https://astro.build) con el adaptador de Vercel. Todas las páginas son estáticas salvo una función serverless (`/api/lead/`) que envía el formulario con [Resend](https://resend.com). CSS plano y una sola tipografía (Familjen Grotesk). La ciudad de la portada es WebGL 2 propio, sin librerías.

## La portada

Un día de trabajo en una ciudad en miniatura. Al bajar, la cámara y la hora avanzan (9:06, 10:30, 12:05, 19:10, 21:30 y el amanecer).

- `src/lib/city/`: `cities.ts` tiene la ciudad de cada idioma (Las Palmas en español, Londres en inglés, Roma en italiano, Estambul en turco, Dubái en árabe, Moscú en ruso, Atenas en griego y, en albanés, una ciudad inventada con monumentos de toda Albania) con sus colores, su agua y sus monumentos, hechos con las piezas de `shapes.ts`. `town.ts` coloca los edificios (las mismas calles en todas), `shaders.ts` los pinta, `engine.ts` pone la cámara y la luz de cada hora (`HOURS`).
- `src/scripts/day.ts`: une el desplazamiento con la cámara (`SHOTS`), los marcadores y la prueba de dictado.
- `src/scripts/town.ts`: la ciudad en las demás páginas. Cada sección `data-view` es un lugar y una hora; `src/scripts/stage.ts` tiene lo que comparten todas.
- `src/lib/dictation.ts`: entiende la frase de la prueba con reglas sencillas, en el navegador. No llama a ninguna IA ni envía nada.
- «Mueve la ciudad con tu voz» usa solo el volumen del micrófono: no graba ni envía audio.
- Las portadas (también la de Pro) abren con una imagen fija idéntica a lo primero que dibuja la ciudad (`Still.astro`, `public/img/inicio/`). La ciudad en vivo se prepara cuando la página ya ha cargado, a trozos (`open` en `stage.ts`), y ocupa su lugar sin que se note.
- La imagen se queda si no hay WebGL 2, si no hay tarjeta gráfica (dibujaría el procesador y bloquearía la página) o si las primeras imágenes, que nadie ve, tardan más de 125 ms (`prove` en `stage.ts`). PageSpeed no tiene tarjeta gráfica: mide la página con la imagen. En las demás páginas la imagen de reserva es `cielo-manana-{idioma}.webp` o `cielo-noche-{idioma}.webp`.
- `?3d` en la dirección dibuja la ciudad aunque no haya tarjeta gráfica. **Si cambia la primera vista de una portada, rehacer las imágenes** con `node tools/stills.mjs http://localhost:4330/` (instrucciones dentro).
- Con «reducir movimiento» la ciudad solo se redibuja al desplazarse.

## Idiomas

El inglés vive en la raíz (desde el 31/12/2026; antes, el español); el español en `/es/`, el italiano en `/it/`, el turco en `/tr/`, el árabe en `/ar/`, el ruso en `/ru/`, el griego en `/el/` y el albanés en `/sq/`, con direcciones propias en cada idioma (`/pricing/`, `/es/precios/`, `/it/prezzi/`, `/tr/fiyatlar/`, `/ar/pricing/`, `/ru/ceny/`, `/el/times/`, `/sq/cmimet/`).

- `src/i18n/es.ts`, `en.ts`, `it.ts`, `tr.ts`, `ar.ts`, `ru.ts`, `el.ts`, `sq.ts`: todos los textos. El español define la forma; si falta una clave en otro idioma, `npm test` falla.
- `src/i18n/moved.ts`: las direcciones de antes (español en la raíz, inglés en `/en/`) y adónde llevan ahora.
- `src/i18n/routes.ts`: la dirección de cada página en cada idioma y qué páginas no van a buscadores (`HIDDEN`).
- `src/views/`: una vista por página, la misma para todos los idiomas. `src/legal/{es,en,it,tr,ar,ru,el,sq}/`: textos legales completos.
- `src/pages/[...path].astro` genera todas las páginas a partir de lo anterior.
- **La app y su dictado solo están en español, inglés e italiano.** Las páginas en los otros idiomas lo dicen y enseñan las pantallas en inglés. Cuando la app tenga uno más, cambiar `where`, la pregunta `langs` y la ayuda en su diccionario.
- Las capturas de `public/img/app/{idioma}/` son las españolas con los textos traducidos encima (los mismos textos de la app); cambiarlas por capturas reales cuando las haya.
- A quien llega con el navegador en otro de estos idiomas se le ofrece la página en el suyo (`Offer.astro`). Nunca se le redirige.

El árabe se lee de derecha a izquierda: `dirOf` pone `dir="rtl"` en la página, los estilos usan propiedades lógicas (`margin-inline-start`, `--side` para los degradados), la cámara de la ciudad se refleja (`SIDE` en `engine.ts`) y la letra es Readex Pro, que solo se descarga en `/ar/`. El ruso usa Onest para el cirílico (Familjen Grotesk no lo tiene), que solo se descarga en `/ru/`, y el griego usa Commissioner, que solo se descarga en `/el/`.

Para añadir un idioma: `src/i18n/lang.ts`, un diccionario, sus rutas, sus textos legales, las reglas de `dictation.ts` y `ask.ts`, los textos de `lead.ts`, una ciudad en `cities.ts` y sus imágenes (cielos, `og-image`, pantallas de la app).

## Taskato Pro

La versión para otros negocios, que empieza por el alojamiento, vive en `/pro/` (inglés), `/es/pro/` y `/it/pro/` (los idiomas de la app). Todo lo suyo está en `src/pro/`; comparte motor 3D, formulario y textos legales con el resto.

- **Lo primero es el oficio.** Quien entra elige a qué se dedica en la primera pantalla y cambia todo: palabras, horas, precio y escena 3D. Cada oficio (`TRADES` en `routes.ts`) tiene su página estática en cada idioma; la portada (`/pro/`) es la de pisos turísticos. Sin JavaScript los botones son enlaces; con él, `switch.ts` trae la otra página, cambia lo que es distinto y levanta la escena nueva.
- Textos: `text.ts` (los comunes y los de pisos turísticos) y `trades.ts` (lo que cambia en cada oficio). `plan.ts` y `day.ts` son las cuentas del día: solo números, con pruebas.
- Escenas: `worlds/` tiene una por oficio (`hotel.ts` lleva pisos y hotel, y además `restaurant`, `cleaning`, `building`, `service`), todas sobre `world.ts`. Todo lo que se mueve es función de la hora.
- Precio (`price.ts`): los pisos turísticos cuentan por pisos; los demás oficios, por personas.
- Para añadir un oficio: `routes.ts`, `trades.ts`, su cadena en `plan.ts`, su escena en `worlds/`, su icono en `Pick.astro` y sus imágenes con `tools/stills.mjs`.
- Lo demás: `Pick.astro` (el selector), `Layout`, `Home`, `Contact`, `Thanks`, `home.ts` (portada), `still.ts` (la escena detrás de contacto y gracias), `pro.css` (cada regla dentro de `.pro`).
- El pueblo de la bahía es inventado: `src/lib/city/bay.ts`, activado con `data-town="bay"` en `<html>`.
- **No está abierto al público**: la página lo dice y separa «Ya funciona» de «En construcción» (`state` en `text.ts`). Al terminar algo, moverlo de una lista a la otra. Los precios están en `price.ts`.
- El formulario envía `product=pro`: los correos dicen «Taskato Pro».

## Buscadores

Cada página tiene título y descripción propios, dirección canónica, `hreflang` recíproco (con inglés como `x-default`), imagen para compartir en su idioma y datos estructurados. `sitemap.xml` y `robots.txt` se generan solos. Los textos legales en borrador, los avisos del formulario y la 404 llevan `noindex`: cuando los legales sean definitivos, sácalos de `HIDDEN`.

**Dominio**: la dirección oficial es `https://taskato.eu` (`astro.config.mjs`), ya añadida al proyecto en Vercel. Pendiente: marcar `taskato-site.vercel.app` y `equipo-tareas-nine.vercel.app` como redirección hacia ella (las apps y las fichas de las tiendas enlazan la segunda) y verificar el dominio en Google Search Console y Bing Webmaster Tools, con `/sitemap.xml`.

## Desarrollo

```bash
npm install
cp .env.example .env   # rellena lo que necesites (sin RESEND_* el formulario responde «no se pudo enviar»)
npm run dev            # http://localhost:4321/
npm test               # formulario, correos, textos y prueba de dictado
npm run build          # genera .vercel/output (estático + función)
python3 -m http.server 4330 -d .vercel/output/static &   # y luego:
python3 tools/check_links.py http://localhost:4330/      # revisa enlaces y recursos
```

## Despliegue (Vercel)

1. En Vercel: **Add New → Project → importar `dokuzai/taskato-site`**. Framework: Astro (se detecta solo). Sin más ajustes.
2. **Environment Variables** (Production y Preview):

   | Variable | Obligatoria | Valor |
   |---|---|---|
   | `RESEND_API_KEY` | sí (secreta) | API key de Resend con permiso de envío |
   | `RESEND_FROM` | sí | remitente de un dominio **verificado en Resend**, p. ej. `Taskato <hola@dokuz.ai>` |
   | `LEAD_NOTIFY_TO` | no | dónde llegan las solicitudes (por defecto `hi@taskato.eu`) |
   | `RESEND_SEGMENT_ID` | no | segmento de Resend para las novedades |
   | `PUBLIC_GA_ID` | no | ID de medición de GA4 (`G-…`). Vacío = sin Google Analytics, sin cookies, sin banner |
   | `SITE_ORIGIN` | no | para usar otra dirección (por defecto, `https://taskato.eu`) |

3. Cada push a `main` despliega a producción; cada rama, una vista previa. Tras cambiar variables, vuelve a desplegar.

**Resend**: verifica el dominio de `RESEND_FROM` (registros DNS SPF/DKIM) antes de nada; sin dominio verificado Resend solo deja enviar a la dirección de la propia cuenta.

## Formulario de contacto

`src/components/LeadForm.astro` → `POST /api/lead/` (`src/pages/api/lead.ts`, lógica en `src/lib/lead.ts`):

1. Valida los datos (también sin JavaScript: envío normal + redirección a `/contact/thanks/` o `/contact/error/`, en su idioma).
2. Envía un aviso al equipo (`reply_to` = la persona, para contestar directamente).
3. Envía una confirmación automática a la persona.
4. **Solo si marca la casilla de novedades** (consentimiento expreso, desmarcada por defecto), la añade como contacto en Resend (y al segmento, si está configurado).

Antispam: campo trampa oculto, tiempo mínimo de rellenado (3 s), límite de 5 envíos/10 min por IP y por instancia, y la protección CSRF de Astro. Para un límite estricto, añade una regla de rate limit en Vercel Firewall.

## Cookies y analítica

**Visitas**: `src/components/Visits.astro` las cuenta con Vercel Web Analytics en todas las páginas (también las de Pro), sin cookies ni aviso. Se activa una vez en Vercel → `taskato-site` → **Analytics** y se ve ahí mismo. El plan gratuito incluye 50.000 visitas al mes y enseña el último mes. Quien envía el formulario llega a la página de gracias: sus visitas son los contactos. Las políticas de privacidad y cookies describen lo que recoge.

Lo que sigue es para Google Analytics, que está apagado:

`src/components/CookieConsent.astro`: banner con «Aceptar», «Rechazar» y «Configurar» al mismo nivel. **Google Analytics no se carga hasta que se acepta** (Consent Mode v2, implementación básica; señales publicitarias denegadas). La elección se guarda 12 meses en `localStorage` y se puede cambiar con «Configurar cookies» en el pie. Al retirar el consentimiento se borran las cookies `_ga*`. Si se añaden nuevas finalidades, sube `CONSENT_VERSION` para volver a preguntar y actualiza la política de cookies.

En GA4: marca `generate_lead` como evento clave y ajusta la retención de datos (la política de cookies dice 2 meses: si eliges 14, cámbialo allí).

## Estructura

- `src/pages/`: rutas, `sitemap.xml`, `robots.txt` y `api/lead.ts`. Las direcciones antiguas (`/como-funciona/`, `/integraciones/`, `/soluciones/*`) redirigen desde `astro.config.mjs`
- `src/layouts/Base.astro`: cabecera, SEO y Open Graph, datos estructurados, banner de cookies y pie
- `src/lib/site.ts`: datos del sitio, enlaces a la app (`LINKS`), `GA_ID`
- `src/lib/price.ts`: precio de la IA (`AI_PRICE`). `src/lib/faq.ts`: preguntas y datos estructurados
- `public/img`: capturas de la app, cielos, imagen para compartir e iconos
- `.github/workflows/ci.yml`: auditoría de dependencias, pruebas, build y enlaces

Precios: Taskato es gratis para siempre; las funciones de IA cuestan 20 € al mes por persona. Todavía no se pueden contratar en línea: el sitio invita a escribir.

## TODO

- [ ] **Vercel**: crear el proyecto, configurar variables y retirar GitHub Pages (Settings → Pages → desactivar; borrar la rama `gh-pages`).
- [ ] **Resend**: verificar el dominio del remitente, crear la API key y (opcional) el segmento de novedades.
- [ ] **GA4**: crear la propiedad, poner `PUBLIC_GA_ID`, aceptar las condiciones de tratamiento de datos y fijar la retención.
- [ ] **Contratar la IA**: cuando la app tenga cobro, cambiar «Escríbenos para activarla» en los cuatro diccionarios.
- [ ] **WhatsApp**: hoy se anuncia como «en preparación»; actualizar cuando funcione.
- [ ] **Dominio propio** (ver «Buscadores»).
- [ ] **Textos legales**: aviso legal, privacidad, cookies y términos son **BORRADORES**; falta la ley aplicable del aviso legal; requieren revisión jurídica (incluido representante en la UE, art. 27 RGPD, si el titular no reside en la UE, y normativa de cada país de LatAm) antes de publicar el servicio.
- [ ] **Privacidad de la app** (`legal/privacidad-app`): revisar lo que dice de contactos, calendario, fotos y avisos, que la app usa ahora.
- [ ] Añadir testimonios, logos o cifras **solo cuando sean reales** (ahora no hay ninguno).

## Contenido sensible

Sin testimonios, logos de clientes ni estadísticas inventadas. Las personas y cifras de la portada son de ejemplo y así se indica. Las afirmaciones de RGPD/UE se formulan como objetivos de diseño.
