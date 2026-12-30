// Artículos del blog. Artículo nuevo = una entrada aquí (y su línea en public/llms.txt).
// routes.ts genera /blog/<slug>, el sitemap y el JSON-LD; App.tsx la monta con ArticuloPage.
// Reglas: datos con fuente y fecha de consulta, sin métricas ni clientes inventados.

import { AGENTE_DESDE, AGENTE_MES_DESDE, fmtMXN } from './home'
import type { Faq } from './types'

export interface Bloque {
  h2: string
  parrafos?: string[]
  lista?: string[]
  tabla?: { columnas: string[]; filas: string[][] }
}

export interface Articulo {
  slug: string
  /** Título del <title> sin sufijo (≤ 44 caracteres). */
  title: string
  h1: string
  description: string
  /** AAAA-MM-DD, hora de Querétaro. */
  fecha: string
  categoria: string
  /** Respuesta directa a la pregunta del título: es lo que citan Google y los asistentes. */
  resumen: string
  bloques: Bloque[]
  faqs: Faq[]
  fuentes: { label: string; url: string }[]
  cta: { href: string; label: string; waText: string }
}

export const ARTICULOS: Articulo[] = [
  {
    slug: 'cuanto-cuesta-agente-ia-whatsapp',
    title: 'Cuánto cuesta un agente de IA en WhatsApp',
    h1: 'Cuánto cuesta un agente de IA para WhatsApp en México',
    description:
      'Qué se paga en un agente de IA para WhatsApp: implementación, mensualidad y consumo de Meta. Rangos publicados en México y qué preguntar antes de contratar.',
    fecha: '2026-12-30',
    categoria: 'Agentes de IA',
    resumen:
      'En México, los proveedores que revisamos publican implementaciones de $2,500 a $35,900 MXN y mensualidades de $1,500 a $4,500 MXN. Casi nunca se comparan igual: unos cobran todo al inicio, otros una mensualidad, y el consumo de WhatsApp suele ir aparte.',
    bloques: [
      {
        h2: 'Las tres partes del costo',
        parrafos: ['Para comparar dos cotizaciones, separa siempre estos tres conceptos. Si uno no aparece, pregunta por él.'],
        lista: [
          'Implementación: el trabajo de configurar el agente, cargar tu información, conectarlo a tus sistemas y probarlo. Se paga una vez.',
          'Mensualidad: servidores, ajustes, soporte y, a veces, la licencia de una plataforma o CRM.',
          'Consumo: los mensajes que cobra Meta y el uso del modelo de inteligencia artificial. Sube y baja con tus conversaciones.',
        ],
      },
      {
        h2: 'Rangos que se publican en México',
        parrafos: [
          'Revisamos páginas de proveedores con precio a la vista el 30 de diciembre de 2026. Son tres proveedores: una muestra pequeña, útil para ubicarse, no un estudio de mercado.',
        ],
        tabla: {
          columnas: ['Modelo de cobro', 'Implementación', 'Mensualidad'],
          filas: [
            ['Pago único, con agenda conectada', '$12,900 a $35,900', 'No la indica'],
            ['Agente con CRM incluido', '$7,990 más IVA', '$2,990 más IVA, consumo aparte'],
            ['Planes por nivel de servicio', '$5,500 a $9,500 más IVA', '$2,500 a $4,500 más IVA'],
            ['Plan básico de respuestas', '$2,500 más IVA, sin costo en promoción', '$1,500 más IVA'],
          ],
        },
      },
      {
        h2: 'Lo que cobra Meta por los mensajes',
        parrafos: [
          'Que un cliente te escriba no tiene costo. Lo que se cobra son los mensajes que envía tu negocio por la plataforma de WhatsApp.',
          'Desde el 1 de octubre de 2026, las respuestas normales dentro de una conversación incluyen 1,000 mensajes sin costo al mes por número. A partir del 1,001 se cobran por mensaje. Las plantillas, como recordatorios y promociones, tienen su propia tarifa.',
          'Meta ajusta sus precios durante el año, así que pide la tarifa vigente al momento de contratar.',
        ],
      },
      {
        h2: 'Qué hace que un agente cueste más',
        lista: [
          'Conectarlo a un sistema. Responder preguntas es sencillo; consultar existencias o apartar una cita real requiere una integración.',
          'El número de tareas. Agendar, cobrar y dar seguimiento son tres flujos, cada uno con sus pruebas.',
          'La información de partida. Si precios y políticas no están escritos, primero hay que ordenarlos.',
          'Quién lo mantiene. Un agente necesita ajustes cuando cambian tus precios, horarios o servicios.',
        ],
      },
      {
        h2: 'Preguntas para hacer antes de contratar',
        lista: [
          '¿El precio incluye IVA, y qué pago cada mes?',
          '¿El consumo de Meta y de la inteligencia artificial está incluido o va aparte?',
          '¿Dónde queda registrado un pedido o una cita?',
          '¿Cómo pasa la conversación a una persona?',
          '¿El número y la cuenta de WhatsApp quedan a mi nombre?',
          '¿Qué me llevo si dejo el servicio?',
        ],
      },
      {
        h2: '¿Te conviene?',
        parrafos: [
          'Conviene cuando recibes muchas preguntas parecidas, pierdes ventas por contestar tarde o alguien pasa horas copiando datos del chat. Si recibes pocos mensajes al día, la app gratuita de WhatsApp Business con respuestas rápidas puede ser suficiente por ahora.',
          `En Revolution505, un agente conectado a tu sistema empieza en ${fmtMXN(AGENTE_DESDE)} MXN de implementación y ${fmtMXN(AGENTE_MES_DESDE)} MXN al mes, más IVA. Los mensajes que cobra Meta van aparte.`,
        ],
      },
    ],
    faqs: [
      {
        q: '¿Hay agentes de IA para WhatsApp gratis?',
        a: 'Hay planes gratuitos con límites de mensajes o de funciones, útiles para probar. La conexión con tu agenda, inventario o CRM normalmente requiere un plan de pago o un desarrollo.',
      },
      {
        q: '¿WhatsApp permite usar inteligencia artificial?',
        a: 'Sí, para atender a los clientes de un negocio. Lo que Meta restringió en 2026 son los asistentes de uso general, donde la inteligencia artificial es el producto principal.',
      },
    ],
    fuentes: [
      { label: 'Meta: precios de WhatsApp Business Platform', url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing' },
      { label: 'Simplixy: chatbot de WhatsApp en Querétaro', url: 'https://simplixy.com.mx/chatbot-whatsapp-queretaro/' },
      { label: 'CE Digital: chatbot con IA en Querétaro', url: 'https://cedigital.mx/chatbot-ia-whatsapp-queretaro/' },
      { label: 'Graphic Genius: chatbot de WhatsApp para empresas', url: 'https://graphicgenius.com.mx/servicios/chatbot-whatsapp-empresas/' },
      { label: 'TechCrunch: cambio de reglas de WhatsApp sobre chatbots', url: 'https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/' },
    ],
    cta: {
      href: '/agente-ia-whatsapp',
      label: 'Ver el agente conectado',
      waText: 'Hola, leí su artículo sobre agentes de IA y quiero cotizar uno para mi negocio.',
    },
  },
]

/** Más reciente primero. */
export const ARTICULOS_RECIENTES = [...ARTICULOS].sort((a, b) => b.fecha.localeCompare(a.fecha))

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

/** Sin Date ni Intl: mismo texto en el prerender y en el navegador. */
export function fechaLarga(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} de ${MESES[m - 1]} de ${y}`
}
