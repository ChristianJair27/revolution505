// Contenido del home: servicios, precios, proceso y preguntas frecuentes.
// Lo usan los componentes visibles y el JSON-LD (src/seo/schema.ts), para que nunca se contradigan.
//
// Todas las cifras son las que el sitio ya publicaba antes del rediseño (planes, /sistemas, landings y FAQ).
// PENDIENTE-CHRISTIAN: confirmar precios, IVA, anticipo, renovación anual y mantenimiento antes de publicar.

import { WA } from '../constants/whatsapp'
import type { Faq, Item } from './types'

export const fmtMXN = (n: number) => `$${new Intl.NumberFormat('es-MX').format(n)}`

export const DEFINICION =
  'Revolution505 es un estudio de software en Querétaro que crea páginas web, agentes de IA para WhatsApp y sistemas a la medida para negocios de todo México.'

// ── Planes web ───────────────────────────────────────────────────────────────
export interface Plan {
  id: string
  name: string
  price: number
  desc: string
  /** Qué es, en una frase corta para la portada. */
  short: string
  delivery: string
  /** Soporte después de la entrega. */
  support: string
  recommended?: boolean
  includes: string[]
  excludes: string
  wa: string
}

export const REVISIONES = '2 rondas de revisión del diseño'

export const PLANES: Plan[] = [
  {
    id: 'esencial',
    name: 'Esencial',
    price: 6_500,
    desc: 'Una página para empezar a recibir mensajes.',
    short: 'Una página.',
    delivery: '5 a 7 días hábiles',
    support: 'Se define en la propuesta',
    includes: [
      'Landing page de 1 página',
      'Diseño para celular y computadora',
      'Formulario y botón de WhatsApp',
      'SEO básico',
      'Hosting y dominio .com.mx por 1 año',
    ],
    excludes: 'Blog, panel para editar ni Google Analytics.',
    wa: WA.planBasico,
  },
  {
    id: 'profesional',
    name: 'Profesional',
    price: 12_500,
    desc: 'Sitio completo para un negocio establecido.',
    short: 'Hasta 5 páginas y blog.',
    delivery: '10 a 15 días hábiles',
    support: '30 días',
    recommended: true,
    includes: [
      'Sitio de hasta 5 páginas',
      'Diseño personalizado',
      'Blog y panel para editar',
      'SEO completo, Analytics y Search Console',
      'Capacitación de 2 horas',
      'Hosting y dominio por 1 año',
    ],
    excludes: 'Tienda en línea, reservas ni integraciones por API.',
    wa: WA.planPro,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 22_500,
    desc: 'Sitio amplio con tienda en línea o reservas.',
    short: 'Tienda o reservas.',
    delivery: '20 a 25 días hábiles',
    support: '60 días, prioritario',
    includes: [
      'Hasta 12 páginas y landings',
      'Tienda en línea o reservas',
      'SEO avanzado y perfil de Google',
      'Panel completo y correos corporativos',
      'Integraciones (WhatsApp Business, CRM)',
      'Hosting y dominio por 1 año',
    ],
    excludes: 'Sistemas POS o CRM a la medida.',
    wa: WA.planPremium,
  },
]

export const PRECIO_DESDE = PLANES[0].price

// ── Sistemas ─────────────────────────────────────────────────────────────────
export interface SistemaPrecio {
  name: string
  price: number
  desc: string
  wa: string
}

// El precio de entrada de sistemas es uno solo en todo el sitio: el punto de venta para comercios.
// PENDIENTE-CHRISTIAN: confirmar $14,000 como entrada.
export const SISTEMA_DESDE = 14_000
export const SISTEMAS: SistemaPrecio[] = [
  { name: 'Punto de venta para comercios', price: SISTEMA_DESDE, desc: 'Ventas, inventario, clientes y reportes. 20 a 30 días hábiles.', wa: WA.sistPOSGeneral },
  { name: 'Punto de venta para restaurantes', price: 18_000, desc: 'Mesas, cocina, cobro y reportes. 20 a 30 días hábiles.', wa: WA.sistPOSRestaurante },
  { name: 'Sistema de reservas', price: 16_000, desc: 'Agenda, confirmaciones y recordatorios. 18 a 25 días hábiles.', wa: WA.sistReservas },
  { name: 'CRM', price: 22_000, desc: 'Clientes, seguimiento y embudo de ventas. 25 a 35 días hábiles.', wa: WA.sistCRM },
]

export const MANTENIMIENTO_DESDE = 800

// Agente de WhatsApp y automatización (30-dic-2026). Christian delegó la decisión del precio.
// Si cambian, actualizar también public/llms.txt (hay prueba).
export const AGENTE_DESDE = 14_900
export const AGENTE_MES_DESDE = 2_490
export const AUTOMATIZACION_DESDE = 8_900

export const CONDICIONES: Item[] = [
  { title: 'IVA', text: 'Los precios están en pesos mexicanos más IVA.' },
  { title: 'Forma de pago', text: 'Anticipo del 50 % para empezar. El plan de pagos va en la propuesta escrita.' },
  { title: 'Extras', text: 'Páginas o funciones adicionales se cotizan por escrito antes de hacerlas.' },
  { title: 'Renovación anual', text: 'Hosting y dominio: 1 año incluido. Después, aproximadamente $1,500 MXN al año.' },
  { title: 'Mantenimiento', text: `Opcional, desde ${fmtMXN(MANTENIMIENTO_DESDE)} MXN al mes, sin contrato forzoso.` },
  { title: 'Revisiones', text: 'Apruebas el diseño antes de programar. Incluye 2 rondas de cambios.' },
]

// ── Servicios ────────────────────────────────────────────────────────────────
export type ServicioId = 'agente' | 'automatizacion' | 'web' | 'sistemas'

export interface Servicio {
  id: ServicioId
  title: string
  text: string
  points: string[]
  price: number
  /** Aclaración después del precio, p. ej. "por proceso". */
  unit?: string
  href: string
  linkLabel: string
  wa: string
}

export const SERVICIOS: Servicio[] = [
  {
    id: 'agente',
    title: 'Agente de IA para WhatsApp',
    text: '¿Clientes en visto? Tu WhatsApp les contesta.',
    points: [
      'Contesta dudas frecuentes aunque no estés',
      'Agenda citas, reservas y pedidos',
      'Reúne datos para cotizar y da seguimiento',
      'Pasa el caso a una persona cuando hace falta',
    ],
    price: AGENTE_DESDE,
    unit: `y ${fmtMXN(AGENTE_MES_DESDE)} al mes`,
    href: '/agente-ia-whatsapp',
    linkLabel: 'Ver el agente de IA',
    wa: WA.servAgente,
  },
  {
    id: 'automatizacion',
    title: 'Automatización',
    text: 'Deja de capturar lo mismo dos veces.',
    points: [
      'Menos tareas manuales y repetitivas',
      'Menos errores al pasar datos',
      'Avisos y recordatorios automáticos',
      'Conecta herramientas que ya usas',
    ],
    price: AUTOMATIZACION_DESDE,
    unit: 'por proceso',
    href: '/automatizacion',
    linkLabel: 'Ver automatización',
    wa: WA.servAutomatizacion,
  },
  {
    id: 'web',
    title: 'Páginas web y tiendas',
    text: 'Sitios, tiendas y reservas en línea.',
    points: [
      'Diseño a la medida de tu negocio',
      'Desde una página hasta tienda o reservas',
      'Hosting y dominio incluidos el primer año',
      'Contacto directo por WhatsApp',
    ],
    price: PRECIO_DESDE,
    href: '/precios',
    linkLabel: 'Ver precios de páginas web',
    wa: WA.servWeb,
  },
  {
    id: 'sistemas',
    title: 'Sistemas a la medida',
    text: 'Punto de venta, reservas, inventario y CRM.',
    points: [
      'Ventas e inventario en un solo lugar',
      'Control de reservas y agenda',
      'Historial y seguimiento de clientes',
      'Se adapta a cómo trabaja tu equipo',
    ],
    price: SISTEMA_DESDE,
    href: '/sistemas',
    linkLabel: 'Ver sistemas y precios',
    wa: WA.servSistemas,
  },
]

// ── Proceso ──────────────────────────────────────────────────────────────────
export const PASOS: Item[] = [
  { title: 'Nos cuentas tu idea', text: 'Por WhatsApp, correo o llamada. Sin costo.' },
  { title: 'Recibes la propuesta', text: 'Alcance, precio y plazo por escrito antes de empezar.' },
  { title: 'Apruebas el diseño', text: 'Lo ves antes de programar y pides cambios.' },
  { title: 'Publicamos tu sitio', text: 'Lo damos de alta en Google y te enseñamos a usarlo.' },
]

// ── Preguntas frecuentes ─────────────────────────────────────────────────────
// La primera oración responde directo: es la que citan Google y los asistentes de IA.
export const FAQS: Faq[] = [
  {
    q: '¿Cuánto cuesta una página web en Querétaro?',
    a: 'En Revolution505 una página web cuesta desde $6,500 MXN más IVA. Ese precio es de una landing de una página. Un sitio de hasta 5 páginas cuesta $12,500 MXN y uno de hasta 12 páginas con tienda en línea o reservas, $22,500 MXN. El precio final se confirma por escrito antes de empezar.',
  },
  {
    q: '¿Cuánto cuesta un agente de IA para WhatsApp?',
    a: `Desde ${fmtMXN(AGENTE_DESDE)} MXN de implementación y ${fmtMXN(AGENTE_MES_DESDE)} MXN al mes, más IVA. Los mensajes que cobra Meta van aparte. El precio final depende de las tareas que resuelve y los sistemas que conecta, y se confirma por escrito.`,
  },
  {
    q: '¿Cuánto tiempo tarda en estar lista?',
    a: 'Una landing page tarda de 5 a 7 días hábiles. Un sitio de hasta 5 páginas toma de 10 a 15 días hábiles y uno de hasta 12 páginas, de 20 a 25. Los sistemas a la medida toman de 18 a 35 días hábiles, según sus funciones. El plazo exacto va en la propuesta.',
  },
  {
    q: '¿Qué incluye el precio?',
    a: 'Todos los planes incluyen diseño para celular y computadora, botón de WhatsApp, SEO en la página, y hosting con dominio por un año. El plan Profesional agrega blog, panel para editar, Google Analytics y capacitación de 2 horas. El Premium suma tienda en línea o reservas, correos corporativos e integraciones.',
  },
  {
    q: '¿El hosting y el dominio están incluidos?',
    a: 'Sí, los planes web incluyen hosting y dominio .com.mx durante el primer año. A partir del segundo año, la renovación cuesta aproximadamente $1,500 MXN anuales y te avisamos con anticipación. Si quieres que además administremos el sitio, el mantenimiento mensual es opcional y empieza en $800 MXN.',
  },
  {
    q: '¿Hacen tiendas en línea?',
    a: 'Sí, hacemos tiendas en línea dentro del plan Premium, de $22,500 MXN más IVA. Incluye hasta 12 páginas, panel para administrar tu contenido y capacitación. Si necesitas conectar inventario, punto de venta u otro sistema que ya usas, lo revisamos contigo y lo cotizamos por escrito.',
  },
  {
    q: '¿Trabajan con clientes fuera de Querétaro o del extranjero?',
    a: 'Sí, trabajamos a distancia con negocios de todo México y del extranjero. Nuestra base está en Querétaro y coordinamos cada proyecto por WhatsApp, correo y videollamada, sin juntas presenciales obligatorias. Puedes pagar en pesos mexicanos o por transferencia internacional, según el proyecto.',
  },
  {
    q: '¿Qué pasa si no me gusta el diseño?',
    a: 'Te mostramos el diseño antes de programar y puedes pedir cambios en 2 rondas de revisión incluidas. Si en esa etapa no quedas conforme, lo rediseñamos sin costo adicional. Así empezamos a construir solo cuando ya aprobaste cómo se va a ver tu sitio.',
  },
  {
    q: '¿Puedo ver ejemplos de su trabajo?',
    a: 'Sí, en el portafolio puedes ver proyectos reales, casi todos con enlace al sitio en vivo. Hay trabajos para AMQ, Flyzz, La Peña de Santiago y Corporativo Ríos, además de proyectos propios como Ordenar505, LQC y ATAK.GG. Cada caso explica qué necesitaba el cliente y qué construimos.',
  },
]
