// Opciones del brief del home y contenido de la mini preview (todo se dibuja en el navegador, sin servicios externos).

export const GIROS = ['Restaurante', 'Consultorio', 'Despacho', 'Tienda', 'Industria', 'Servicios', 'Otro'] as const
export type Giro = (typeof GIROS)[number]

export const NECESIDADES = ['Página web', 'Tienda en línea', 'Sistema', 'Rediseño'] as const
export type Necesidad = (typeof NECESIDADES)[number]

export interface GiroPreview {
  title: string
  text: string
  /** Botón secundario del mockup. */
  action: string
  items: [string, string, string]
}

export const GIRO_PREVIEW: Record<Giro, GiroPreview> = {
  Restaurante: { title: 'Una mesa te está esperando', text: 'Consulta el menú y reserva en un minuto.', action: 'Ver menú', items: ['Menú', 'Reservaciones', 'Eventos'] },
  Consultorio: { title: 'Tu salud, en buenas manos', text: 'Conoce los tratamientos y agenda tu cita.', action: 'Agendar cita', items: ['Consultas', 'Tratamientos', 'Ubicación'] },
  Despacho: { title: 'Asesoría clara para decidir mejor', text: 'Cuéntanos tu caso y te orientamos.', action: 'Pedir asesoría', items: ['Asesoría', 'Trámites', 'El equipo'] },
  Tienda: { title: 'Encuentra lo que buscas', text: 'Mira el catálogo y pide por WhatsApp.', action: 'Ver catálogo', items: ['Novedades', 'Más pedidos', 'Envíos'] },
  Industria: { title: 'Soluciones hechas con precisión', text: 'Conoce nuestras capacidades y pide cotización.', action: 'Pedir cotización', items: ['Capacidades', 'Proyectos', 'Calidad'] },
  Servicios: { title: 'Lo resolvemos por ti', text: 'Elige el servicio que necesitas y agenda.', action: 'Ver servicios', items: ['Servicios', 'Cobertura', 'Agenda'] },
  Otro: { title: 'Lo que haces, bien presentado', text: 'Todo sobre tu negocio en un solo lugar.', action: 'Conocer más', items: ['Qué hacemos', 'Trabajos', 'Contacto'] },
}

export interface Paleta {
  id: string
  name: string
  bg: string
  ink: string
  soft: string
  main: string
  onMain: string
  /** Titulares con serifa o sin serifa. */
  serif?: boolean
}

export const PALETAS: Paleta[] = [
  { id: 'confianza', name: 'Azul confianza', bg: '#ffffff', ink: '#10233f', soft: '#e6effb', main: '#1d5fd1', onMain: '#ffffff' },
  { id: 'natural', name: 'Verde natural', bg: '#fbfdf8', ink: '#1c3324', soft: '#e1eedd', main: '#2f7a4b', onMain: '#ffffff', serif: true },
  { id: 'calido', name: 'Cálido', bg: '#fffaf3', ink: '#41200f', soft: '#fbe6cf', main: '#bf4a16', onMain: '#ffffff', serif: true },
  { id: 'elegante', name: 'Oscuro elegante', bg: '#17181c', ink: '#f5efe2', soft: '#26282f', main: '#d8b26a', onMain: '#1c1608', serif: true },
  { id: 'fresco', name: 'Rosa fresco', bg: '#fffafc', ink: '#3d1230', soft: '#fbe3ee', main: '#c22a72', onMain: '#ffffff' },
]
