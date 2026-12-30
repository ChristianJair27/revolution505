// Tipos del contenido de las landings (ES/EN) y de los casos de estudio.
// Los datos viven en landings.ts y casos.ts; src/seo/routes.ts los convierte en rutas.

export type Lang = 'es' | 'en'

export interface Item {
  title: string
  text: string
}

export interface Faq {
  q: string
  a: string
}

export interface Price {
  label: string
  value: string
  note: string
}

export interface Landing {
  path: string
  lang: Lang
  /** Título del <title> sin sufijo. */
  title: string
  description: string
  /** Nombre corto para breadcrumb, enlaces internos y schema Service. */
  name: string
  eyebrow: string
  h1: string
  /** Parte del h1 que va en azul (una por titular, manual de imagen). */
  h1Accent?: string
  /** Conversación simulada junto al titular; siempre etiquetada como Demo. */
  chat?: { hora: string; mensajes: { de: 'cliente' | 'agente'; texto: string }[] }
  intro: string[]
  problemsTitle: string
  problems: Item[]
  /** Ejemplo de punta a punta, siempre con datos ficticios. */
  flow?: { title: string; intro: string; steps: { who: string; title: string; text: string }[] }
  compare?: { title: string; columns: [string, string]; rows: { label: string; values: [string, string] }[] }
  servicesTitle: string
  services: Item[]
  steps: Item[]
  /** Solo en español: las páginas EN van sin precios ("Request a quote"). */
  prices?: Price[]
  faqs: Faq[]
  /** Demos para probar (slugs de demos.ts); siempre de negocios ficticios. */
  demos?: string[]
  demosTitle?: string
  demosNote?: string
  /** Casos de estudio relacionados (slugs de casos.ts). */
  cases?: string[]
  related: { href: string; label: string }[]
  waText: string
  /** Equivalente en el otro idioma (hreflang). */
  alternate?: string
  serviceType: string
  areaServed: string[]
}

export interface Caso {
  slug: string
  client: string
  /** Qué hace el cliente, según su propio sitio. */
  sector: string
  /** proceso: en desarrollo, sin publicar · prototipo: vista previa o propuesta. */
  kind: 'cliente' | 'propio' | 'proceso' | 'prototipo'
  category: 'web' | 'sistemas'
  title: string
  summary: string
  /** Contexto del cliente (hechos públicos de su sitio). */
  context: string
  /** Qué construimos (verificable en el sitio en vivo o en el repo). */
  built: string[]
  stack: string[]
  /** Sin enlace cuando el sistema es de acceso privado. */
  liveUrl?: string
  liveLabel?: string
  image: string
  /** Pie de la captura cuando no es la página de inicio del sitio en vivo. */
  imageNote?: string
  year?: string
  /** Hechos cortos para la tarjeta del portafolio. */
  facts: { label: string; value: string }[]
  waText: string
  /** Landing de servicio relacionada. */
  service?: { href: string; label: string }
}
