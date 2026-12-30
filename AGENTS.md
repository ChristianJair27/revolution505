# Revolution505 — Instrucciones para OpenCode

Sitio web corporativo SPA para Revolution505 Tech Solutions (desarrollo web, sistemas, soluciones digitales).

## Stack

- React 19 + TypeScript 5.9 + Vite 7
- React Router v7 (SPA, client-side routing)
- Tailwind CSS v4 via `@tailwindcss/vite` plugin
- Framer Motion + GSAP (animaciones)
- EmailJS (formulario de contacto)
- Lucide React (iconos)
- `@fontsource/inter` + `@fontsource/instrument-serif` (Google Fonts vía npm)

## Comandos

| Comando | Acción |
|---|---|
| `npm run dev` | Servidor dev Vite (HMR) |
| `npm run build` | typecheck + build cliente + build SSR + `scripts/prerender.mjs` (HTML por ruta, 404, sitemap) |
| `npm run lint` | ESLint (`.ts`, `.tsx`, etc.) |
| `npm run preview:php` | Sirve `dist/` con PHP + `scripts/php-router.php` (imita el `.htaccess` de Hostinger) en :8899 |
| `npm test` | Playwright smoke sobre el build (requiere `npm run build`, PHP y Chrome) |

## SEO / prerender (rama seo-v2)

- **`src/seo/routes.ts` es la fuente única** de title/description/canonical/sitemap por ruta. Página nueva = ruta en `App.tsx` (`AppRoutes`) + entrada en `routes.ts`.
- `npm run build` genera `dist/index.html`, `dist/<ruta>.html`, `dist/404.html` (noindex) y `dist/sitemap.xml` (lastmod = último commit de la fuente). `public/sitemap.xml` ya no existe.
- `main.tsx` hidrata (`hydrateRoot`) el HTML prerenderizado. Nada de `window`/`document`/`Math.random` durante el render: solo en `useEffect`/handlers, o la hidratación falla.
- `public/.htaccess`: sin fallback SPA → URLs inexistentes dan **404 real**; `/ruta/` y `/ruta.html` redirigen 301 a `/ruta`.
- **Contenido (rama seo-v2-content)**: landings de servicio ES/EN en `src/content/landings.ts` y casos de estudio en `src/content/casos.ts`. `routes.ts` genera sus rutas, JSON-LD (`src/seo/schema.ts`), `<html lang>` y hreflang; `App.tsx` las monta con `LandingPage` / `CasoPage`. Landing nueva = una entrada en `landings.ts` (servicio) o `landings-giro.ts` (restaurantes, tiendas, despachos, industria), más su línea en `public/llms.txt`. Agente de IA y automatización: `landings-ia.ts`. Blog: artículo nuevo = una entrada en `src/content/blog.ts` más su línea en `llms.txt`, con fuentes y fecha. Título completo ≤ 60 caracteres y descripción ≤ 160 (hay prueba). Imagen para compartir: `public/assets/og-revolution505.png` (1200×630).
- Casos y portafolio: **solo clientes autorizados y hechos verificables** (sitio en vivo o repo). Sin métricas ni testimonios inventados. Páginas EN: sin precios. Demos con negocios ficticios: `src/content/demos.ts`, siempre etiquetadas como "Demo". Las interactivas son HTML estático en `public/demos/` (base común `base.css` y `base.js`, noindex, sin almacenamiento; en el sitio publicado `base.js` manda a GA4 la visita y el clic a WhatsApp, nunca lo que se escribe). Si cambias `base.css` o `base.js`, revisa las cinco.
- Tracking: IDs y labels de Ads en `.env` (valores públicos) → `src/config/tracking.ts`; eventos en `src/lib/gtag.ts` (`generate_lead`, `whatsapp_click`, `phone_click`, `email_click`, `preview_generated`, `demo_open`). GA4 (propiedad Revolution505): eventos clave ya marcados y dimensión "Ubicación del botón" = `cta_location`.

## Arquitectura

- `src/pages/` — 6 páginas: Index (Home nuevo), Portfolio, Clients, Blog, Contact
- `src/components/` — Header, Footer, sections/ (legacy)
- `src/components/redesign/` — Componentes activos. Home (`src/pages/Index.tsx`), en orden: Navbar, HeroSection, PortafolioSection, ClientesSection, ServiciosSection, PreciosSection, BriefSection (+ MiniPreview), ProcesoSection, FAQSection, FooterSection, WhatsAppButton
- `src/content/home.ts` — **Fuente única** de planes, precios, condiciones, servicios, proceso y FAQ. La usan los componentes, `/precios`, `/proceso` y el JSON-LD. Si cambia un precio, cambia también `public/llms.txt` (hay prueba)
- `src/main.tsx` — Entrypoint, hidrata `<App />` en `#root`
- `src/App.tsx` — `AppRoutes` (rutas + 404) envuelto en BrowserRouter; `src/entry-server.tsx` lo envuelve en StaticRouter para prerender
- `src/index.css` — `@import "tailwindcss"` + `@theme` variables + animaciones

## Diseño

- **Tema claro único**: fondo `#f7f8fb` alternado con blanco, texto `#0f172a`, secundario `#475569`, acento `#2563eb`. Variables en `@theme` y `:root` de `src/index.css`; footer en azul marino `#0f1e3d`. Nunca negro puro de fondo.
- **Fuentes**: `Inter` (texto) + `Instrument Serif` recta (`font-display`, titulares).
- **Tailwind v4** — Tema definido vía `@theme` en CSS; no usar `tailwind.config.js` (vestigial).
- **Navbar** — Barra blanca sólida de 64 px. Toda sección con ancla lleva `scroll-mt-16`.
- **Hero** — H1 fijo (sin texto rotativo), precio desde, WhatsApp y capturas reales. Sin video.
- **CTAs de WhatsApp** — Usar `WhatsAppCta` con `location`: llega a GA4 como `cta_location`. Mensajes prellenados sin emojis.
- **WhatsApp flotante** (`WhatsAppButton.tsx`) — No cambiarlo: aprobado por marketing. Usa `.accent-gradient`.
- **Brief con mini preview** — Todo en el navegador (`src/content/brief.ts`). Envía a `/api/lead.php` con WhatsApp **o** correo y dispara `preview_generated` y `generate_lead`.
- **Largo del home** — Meta: cerca de 6,500 px en 1440×900 y 8,500 px en 390×844. Christian pidió mostrar más proyectos (24-dic-2026), así que el portafolio puede pasarse un poco.

## TypeScript

- Strict mode + `noUnusedLocals`, `noUnusedParameters`
- `verbatimModuleSyntax` activo — usar `import type` para importaciones solo de tipos
- `erasableSyntaxOnly` activo — no usar `enum`, `namespace`, etc.

## Quirks / Gotchas

- **EmailJS** — Credenciales hardcodeadas en `src/pages/Contact.tsx:45-49`. No usar `.env` sin migrar.
- **Ruteo** — Todas las rutas activas están en `src/App.tsx`. `src/pages/{Home,Portfolio,Clients,Blog,Contact}.tsx`, `Header`, `Footer` y `components/sections/` son legacy y no se montan.
- **Alias de imports** — No hay alias configurados; usar imports relativos.
- **tailwind.config.js** — Vestigial de v3. Las animaciones que tiene están duplicadas en `index.css`.

## Performance (rama perf)

- **Nada visible arriba del pliegue puede empezar en `opacity:0`** (navbar, H1 y heros): el HTML prerenderizado debe verse sin JS. Animaciones de entrada solo en secciones que entran con scroll.
- Sin loading screen. `main.tsx` hidrata después del primer pintado.
- GSAP + ScrollTrigger se cargan con `withGsap()` (`src/lib/gsap.ts`) tras `load` + idle. No importar `gsap` de forma estática.
- GA4, Ads y Meta Pixel: `gtag()`/`fbq()` encolan desde el inicio; sus librerías se insertan en el evento `load` (`index.html`).
- Imágenes: WebP redimensionadas (≤ 1280 px capturas, ≤ 256 px logos) con `loading="lazy"`. Los PNG originales se quedan solo para OG y páginas legacy.
- Fuentes: `prerender.mjs` precarga Instrument Serif 400 e Inter 400 (latin).
- El home no usa GSAP ni `content-visibility` (rompía los saltos a anclas).
- `tests/perf.spec.ts` vigila lo anterior.

## Estrategia de Marketing (del análisis de competidores)

Ver `ANALISIS_COMPETIDORES.md` para análisis completo. La landing page implementa:
- Precios visibles en 3 niveles
- WhatsApp CTA en cada sección
- SEO local (copy menciona Michoacán, La Piedad, Morelia)
- Copy persuasivo basado en dolor del cliente

## Deploy a Hostinger (revolution505.com)

Solo con "OK deploy" de Christian.

**NUNCA usar `hosting_websites_deploy-static-site-archive` ni ningún deploy por archivo o por Git en la raíz:** vacían o sobrescriben `public_html`, donde viven los subdominios `formulario` (con `respuestas/`, datos que no están en ningún repo), `prevent`, `scripts` y `postiz`.

Camino seguro (no borra nada):
1. `npm run build && npm test`.
2. Con el plugin de Hostinger, `hosting_files_generate-upload-url` (usuario `u522428285`, dominio `revolution505.com`). Las llaves son temporales: pásalas solo por entorno como `HOSTINGER_UPLOAD_URL`, `HOSTINGER_AUTH_KEY` y `HOSTINGER_REST_AUTH_KEY`, nunca en archivos.
3. `npm run deploy:tus -- --dry-run` y luego `npm run deploy:tus`. Sube assets primero, luego páginas y `.htaccess`, e `index.html` al final.
4. Verifica: `/` de formulario, prevent, scripts y postiz igual que antes, `/revisa-tu-sitio` en vivo y el formulario de `/contacto`.

Alternativa sin plugin: FTP con `HOSTINGER_FTP_*` en `.env.local` y `npm run deploy:ftp`.

Los subdominios heredan `public/.htaccess`: toda regla nueva debe ir después del filtro de `HTTP_HOST`. El formulario usa `mail()`; en el servidor no hay `api/lead.config.php`. Respaldo previo al primer deploy: `docs/respaldos/2026-11-04-servidor/`.
