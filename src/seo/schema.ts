import type { Articulo } from '../content/blog'
import { CASOS, casoShortName } from '../content/casos'
import { DEFINICION, FAQS, SERVICIOS } from '../content/home'
import type { Caso, Faq, Landing } from '../content/types'

// JSON-LD por página. Se inyecta en el <head> del HTML prerenderizado (scripts/prerender.mjs).
// Organization (#org) y LocalBusiness (#local) ya están en index.html; aquí solo se referencian.

const SITE = 'https://revolution505.com'
const abs = (path: string) => (path === '/' ? `${SITE}/` : `${SITE}${path}`)

type JsonLd = Record<string, unknown>

function breadcrumb(items: { name: string; path: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  }
}

function faqPage(faqs: Faq[]): JsonLd {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

/** Home: sitio, servicios con precio "desde", preguntas frecuentes y portafolio. Mismos datos que se ven en la página. */
export function homeSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: abs('/'),
        name: 'Revolution505',
        description: DEFINICION,
        inLanguage: 'es-MX',
        publisher: { '@id': `${SITE}/#org` },
      },
      ...SERVICIOS.map((s) => ({
        '@type': 'Service',
        '@id': `${SITE}/#servicio-${s.icon}`,
        name: s.title,
        description: s.text,
        url: abs(s.href),
        provider: { '@id': `${SITE}/#local` },
        areaServed: [{ '@type': 'City', name: 'Querétaro' }, { '@type': 'Country', name: 'México' }],
        offers: {
          '@type': 'Offer',
          url: abs('/precios'),
          priceSpecification: {
            '@type': s.unit ? 'UnitPriceSpecification' : 'PriceSpecification',
            minPrice: s.price,
            priceCurrency: 'MXN',
            valueAddedTaxIncluded: false,
            ...(s.unit ? { unitCode: 'MON' } : {}),
          },
        },
      })),
      faqPage(FAQS),
      {
        '@type': 'ItemList',
        '@id': `${SITE}/#portafolio`,
        name: 'Portafolio de Revolution505',
        itemListElement: CASOS.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: casoShortName(c),
          url: abs(`/portafolio/${c.slug}`),
        })),
      },
    ],
  }
}

/** Páginas principales sin JSON-LD propio (/precios, /portafolio…). */
export function pageSchema(name: string, path: string): JsonLd {
  return { '@context': 'https://schema.org', ...breadcrumb([{ name: 'Inicio', path: '/' }, { name, path }]) }
}

export function landingSchema(l: Landing): JsonLd {
  const home = l.lang === 'en' ? { name: 'Home', path: '/en' } : { name: 'Inicio', path: '/' }
  const crumbs = l.path === home.path ? [home] : [home, { name: l.name, path: l.path }]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${abs(l.path)}#service`,
        name: l.name,
        serviceType: l.serviceType,
        description: l.description,
        url: abs(l.path),
        inLanguage: l.lang === 'en' ? 'en' : 'es-MX',
        provider: { '@id': `${SITE}/#local` },
        areaServed: l.areaServed.map((name) => ({ '@type': 'Place', name })),
      },
      faqPage(l.faqs),
      breadcrumb(crumbs),
    ],
  }
}

export function casoSchema(c: Caso): JsonLd {
  const path = `/portafolio/${c.slug}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${abs(path)}#work`,
        name: c.title,
        description: c.summary,
        url: abs(path),
        image: `${SITE}${c.image}`,
        inLanguage: 'es-MX',
        creator: { '@id': `${SITE}/#org` },
        about: c.client,
        keywords: c.stack.join(', '),
        ...(c.year ? { dateCreated: c.year } : {}),
      },
      breadcrumb([
        { name: 'Inicio', path: '/' },
        { name: 'Portafolio', path: '/portafolio' },
        { name: c.client, path },
      ]),
    ],
  }
}

export function articuloSchema(a: Articulo): JsonLd {
  const path = `/blog/${a.slug}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${abs(path)}#post`,
        headline: a.h1,
        description: a.description,
        url: abs(path),
        mainEntityOfPage: abs(path),
        image: `${SITE}/assets/og-revolution505.png`,
        datePublished: a.fecha,
        inLanguage: 'es-MX',
        author: { '@id': `${SITE}/#org` },
        publisher: { '@id': `${SITE}/#org` },
        citation: a.fuentes.map((f) => f.url),
      },
      faqPage(a.faqs),
      breadcrumb([
        { name: 'Inicio', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: a.title, path },
      ]),
    ],
  }
}
