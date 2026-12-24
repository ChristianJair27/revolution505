// Demos y plantillas propias, publicadas en GitHub Pages (repos públicos de ChristianJair27).
// Los negocios que aparecen son FICTICIOS: siempre se etiquetan como "Demo", nunca como cliente.
// No tienen página propia: enlazan a la demo en vivo. Imágenes: /assets/casos/<slug>-{480,720,960}.webp.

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
