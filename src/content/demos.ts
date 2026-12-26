// SISTEMAS_DEMO: demos interactivas propias, estáticas, en public/demos/<slug>.html (fuera del bundle, con noindex).
// DEMOS: plantillas publicadas en GitHub Pages (repos públicos de ChristianJair27).
// Los negocios que aparecen son FICTICIOS: siempre se etiquetan como "Demo", nunca como cliente.
// No tienen página propia: enlazan a la demo. Imágenes: /assets/casos/<slug>-{480,720,960}.webp.

export interface Demo {
  slug: string
  /** Giro o tipo de sitio que ejemplifica. */
  name: string
  summary: string
  url: string
}

const demo = (slug: string, name: string, summary: string): Demo => ({
  slug,
  name,
  summary,
  url: `https://christianjair27.github.io/${slug}/`,
})

const interactiva = (slug: string, name: string, summary: string): Demo => ({ slug, name, summary, url: `/demos/${slug}` })

export const SISTEMAS_DEMO: Demo[] = [
  interactiva('tienda', 'Tienda en línea', 'Agrega productos al carrito y arma un pedido por WhatsApp.'),
  interactiva('punto-de-venta', 'Punto de venta', 'Abre una mesa, manda a cocina, cobra y revisa el corte.'),
  interactiva('agenda', 'Agenda de citas', 'Reserva como cliente y mira cómo le llega al negocio.'),
  interactiva('crm', 'CRM de ventas', 'Mueve prospectos por etapa y da seguimiento.'),
  interactiva('asistente', 'Asistente de WhatsApp', 'Escribe como cliente y ve lo que recibe tu equipo.'),
]

export const DEMOS: Demo[] = [
  demo('astro-restaurant', 'Restaurante o café', 'Menú por pestañas, galería y reservación de mesa por WhatsApp.'),
  demo('astro-dental-clinic', 'Consultorio dental', 'Tratamientos, ficha del especialista y citas por WhatsApp.'),
  demo('astro-accounting-firm', 'Despacho contable', 'Servicios, planes, calendario fiscal y formulario de contacto.'),
  demo('astro-industrial-b2b', 'Proveedor industrial', 'Capacidades, industrias, calidad y solicitud de cotización.'),
  demo('astro-gym-studio', 'Gimnasio', 'Clases, horario semanal, membresías y clase de prueba.'),
  demo('astro-landing-hvac', 'Servicio a domicilio', 'Landing para aire acondicionado con cotización y mapa.'),
  demo('astro-saas-landing', 'Software (en inglés)', 'Landing de producto con funciones, precios y solicitud de demo.'),
  demo('motion-landing', '3D y animación', 'Landing conceptual con una escena 3D en tiempo real.'),
]

export const getDemo = (slug: string): Demo | undefined => [...SISTEMAS_DEMO, ...DEMOS].find((d) => d.slug === slug)
