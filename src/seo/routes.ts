// ============================================================================
// Fuente única de verdad para SEO por ruta.
// La usan: usePageMeta (navegación en cliente), scripts/prerender.mjs (HTML por
// ruta + sitemap.xml) y scripts/check-seo.mjs (verificación del build).
// Para agregar una página: créala en App.tsx y agrega aquí su entrada.
// ============================================================================

import { ARTICULOS } from '../content/blog'
import { CASOS } from '../content/casos'
import { LANDINGS } from '../content/landings'
import type { Lang } from '../content/types'
import { articuloSchema, casoSchema, homeSchema, landingSchema, pageSchema } from './schema'

export const SITE_URL = 'https://revolution505.com'
export const SITE_NAME = 'Revolution505'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/og-revolution505.png`

export type ChangeFreq = 'daily' | 'weekly' | 'monthly' | 'yearly'

export interface RouteMeta {
  path: string
  /** Título sin sufijo; el sufijo " | Revolution505" se agrega salvo en el home. */
  title: string
  description: string
  ogImage?: string
  changefreq: ChangeFreq
  priority: number
  /** Archivos fuente de la página: su último commit define <lastmod> del sitemap. */
  sources: string[]
  /** Idioma de la página (<html lang>). Por defecto 'es'. */
  lang?: Lang
  /** Ruta equivalente en el otro idioma → <link rel="alternate" hreflang>. */
  alternate?: string
  /** JSON-LD propio de la página (se suma al Organization/LocalBusiness global). */
  jsonLd?: Record<string, unknown>
}

export const routes: RouteMeta[] = [
  {
    path: '/',
    alternate: '/en',
    title: 'Páginas web y agentes de IA en México | Revolution505',
    description:
      'Páginas web desde $6,500 + IVA, sistemas y agentes de IA para WhatsApp. Estudio en Querétaro, para todo México.',
    changefreq: 'weekly',
    priority: 1.0,
    sources: ['src/pages/Index.tsx', 'src/components/redesign', 'src/content/home.ts'],
    jsonLd: homeSchema(),
  },
  {
    path: '/precios',
    title: 'Precios de páginas web en México',
    description:
      'Cuánto cuesta una página web: planes de $6,500, $12,500 y $22,500 MXN más IVA, con hosting y dominio por 1 año. Mira qué incluye cada uno y cotiza.',
    changefreq: 'weekly',
    priority: 0.9,
    sources: ['src/pages/redesign/PreciosPage.tsx', 'src/components/redesign/PreciosSection.tsx', 'src/content/home.ts'],
  },
  {
    path: '/sistemas',
    title: 'Sistemas a la medida: POS, CRM y citas',
    description:
      'Desarrollamos punto de venta, sistema de reservas y CRM a la medida de tu negocio. El código es tuyo. Estudio en Querétaro, trabajo en todo México.',
    changefreq: 'weekly',
    priority: 0.8,
    sources: ['src/pages/redesign/SistemasPage.tsx'],
  },
  {
    path: '/portafolio',
    title: 'Portafolio de páginas web y sistemas',
    description:
      'Páginas web y sistemas que hicimos para AMQ, Flyzz, La Peña de Santiago y Corporativo Ríos, más proyectos propios y demos que puedes probar.',
    changefreq: 'monthly',
    priority: 0.8,
    sources: ['src/pages/redesign/PortafolioPage.tsx', 'src/content/casos.ts'],
  },
  {
    path: '/proceso',
    title: 'Cómo hacemos tu página web',
    description:
      'Así trabajamos: propuesta por escrito, diseño que apruebas antes de programar, avances y publicación. Clientes en Querétaro, México y el extranjero.',
    changefreq: 'monthly',
    priority: 0.7,
    sources: ['src/pages/redesign/ProcesoPag.tsx'],
  },
  {
    path: '/contacto',
    title: 'Cotiza tu página web o sistema',
    description:
      'Cuéntanos qué necesitas por WhatsApp, correo o formulario y recibe una propuesta por escrito, sin compromiso. Estamos en Querétaro, México.',
    changefreq: 'monthly',
    priority: 0.9,
    sources: ['src/pages/redesign/ContactoPage.tsx'],
  },
  {
    path: '/revisa-tu-sitio',
    title: 'Revisa tu página web gratis',
    description:
      'Herramienta gratis: revisa si tu página tiene https, WhatsApp que funciona, buena vista en celular y título para Google. Pide la auditoría sin costo.',
    changefreq: 'monthly',
    priority: 0.8,
    sources: ['src/pages/redesign/RevisaTuSitioPage.tsx', 'public/api/check.php'],
  },
  {
    path: '/aviso-de-privacidad',
    title: 'Aviso de privacidad',
    description:
      'Qué datos personales recibe Revolution505 en sus formularios y WhatsApp, para qué los usa y cómo pedir acceso, corrección o eliminación.',
    changefreq: 'yearly',
    priority: 0.2,
    sources: ['src/pages/redesign/PrivacidadPage.tsx'],
  },
  {
    path: '/blog',
    title: 'Blog de páginas web, sistemas e IA',
    description:
      'Guías claras sobre costos de páginas web, sistemas, automatización y agentes de IA para negocios en México, con fuentes y precios para comparar.',
    changefreq: 'weekly',
    priority: 0.7,
    sources: ['src/content/blog.ts', 'src/pages/redesign/BlogPage.tsx'],
  },
]

// Páginas principales: ruta de navegación para Google (el home y las landings traen su propio JSON-LD)
for (const r of routes) r.jsonLd ??= pageSchema(r.title, r.path)

// Landings de servicio (ES con precios, EN sin precios) — contenido en src/content/landings.ts
routes.push(
  ...LANDINGS.map((l) => ({
    path: l.path,
    title: l.title,
    description: l.description,
    changefreq: 'monthly' as const,
    priority: l.path === '/en' ? 0.8 : 0.7,
    sources: ['src/content/landings.ts', 'src/content/landings-giro.ts', 'src/content/landings-ia.ts', 'src/pages/redesign/LandingPage.tsx'],
    lang: l.lang,
    alternate: l.alternate,
    jsonLd: landingSchema(l),
  })),
)

/** "… — Caso de estudio" solo si el título completo cabe en Google (~60 caracteres). */
const casoTitle = (name: string) => {
  const long = `${name} — Caso de estudio`
  return `${long} | ${SITE_NAME}`.length <= 60 ? long : name
}

// Casos de estudio — contenido en src/content/casos.ts
routes.push(
  ...CASOS.map((c) => ({
    path: `/portafolio/${c.slug}`,
    title: casoTitle(c.client.split(' — ')[0].split(' (')[0]),
    description: c.summary,
    ogImage: `${SITE_URL}${c.image}`,
    changefreq: 'yearly' as const,
    priority: 0.6,
    sources: ['src/content/casos.ts', 'src/pages/redesign/CasoPage.tsx'],
    jsonLd: casoSchema(c),
  })),
)

// Artículos del blog — contenido en src/content/blog.ts
routes.push(
  ...ARTICULOS.map((a) => ({
    path: `/blog/${a.slug}`,
    title: a.title,
    description: a.description,
    changefreq: 'monthly' as const,
    priority: 0.6,
    sources: ['src/content/blog.ts', 'src/pages/redesign/ArticuloPage.tsx'],
    jsonLd: articuloSchema(a),
  })),
)

/** Meta de la página 404 (no va en el sitemap, lleva noindex). */
export const NOT_FOUND_META = {
  title: 'Página no encontrada',
  description: 'La página que buscas no existe o se movió. Revisa nuestros servicios o escríbenos por WhatsApp.',
}

export function fullTitle(route: Pick<RouteMeta, 'path' | 'title'>): string {
  return route.path === '/' ? route.title : `${route.title} | ${SITE_NAME}`
}

export function canonicalUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}

export function getRoute(path: string): RouteMeta | undefined {
  return routes.find((r) => r.path === path)
}
