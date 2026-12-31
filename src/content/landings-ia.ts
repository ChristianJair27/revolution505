import { AGENTE_DESDE, AGENTE_MES_DESDE, AUTOMATIZACION_DESDE, fmtMXN } from './home'
import type { Landing } from './types'

// Agente de IA para WhatsApp y automatización (30-dic-2026).
// Enfoque: el agente conectado a la operación del negocio, no un chatbot suelto.
// Todos los precios salen de home.ts. El titular del agente repite el del anuncio de Rosaura.
// No hay clientes con agente: no decir que los hay. Los casos enlazados son sitios y sistemas.

const AREA = ['Querétaro', 'México']

export const LANDINGS_IA: Landing[] = [
  {
    path: '/agente-ia-whatsapp',
    lang: 'es',
    title: 'Agente de IA para WhatsApp en Querétaro',
    description:
      'Agente de IA para WhatsApp conectado a tu agenda, inventario o CRM: contesta, registra el pedido o la cita y avisa a tu equipo. Prueba la demo y cotiza.',
    name: 'Agente de IA para WhatsApp',
    eyebrow: 'WhatsApp · Inteligencia artificial',
    h1: 'Agente de IA para WhatsApp: tu negocio contesta aunque tú no estés',
    h1Accent: 'tu negocio contesta',
    chat: {
      hora: '11:40 p. m.',
      mensajes: [
        { de: 'cliente', texto: 'Hola, ¿tienen cita mañana?' },
        { de: 'agente', texto: 'Sí, a las 10:00 o a las 12:00. ¿Cuál te aparto?' },
        { de: 'cliente', texto: 'A las 10, porfa' },
        { de: 'agente', texto: 'Listo, quedó agendada.' },
      ],
    },
    intro: [
      'Es un asistente que entiende lo que escribe tu cliente, consulta la información de tu negocio y completa una tarea: aparta una cita, levanta un pedido o registra un prospecto.',
      'Contestar rápido es solo la mitad. Si después alguien tiene que copiar el pedido a una libreta, el problema sigue ahí. Por eso conectamos el agente con el sistema donde ya trabajas, o construimos el que te falta.',
    ],
    problemsTitle: 'Lo que un chatbot suelto no resuelve',
    problems: [
      { title: 'Contesta, pero no sabe', text: 'Repite textos fijos. No puede decir si queda producto ni qué horario está libre hoy.' },
      { title: 'Alguien captura todo otra vez', text: 'El pedido se queda en el chat y una persona lo pasa a mano a la agenda, la caja o el Excel.' },
      { title: 'Nadie ve qué pasó', text: 'Sin registro, no sabes cuántos preguntaron, cuántos compraron ni a quién falta darle seguimiento.' },
    ],
    flow: {
      title: 'Qué pasa detrás de esa conversación',
      intro: 'Ejemplo de cómo trabajaría en un consultorio. Los datos son ficticios.',
      steps: [
        { who: 'Tu cliente', title: '“¿Tienen cita mañana?”', text: 'Escribe a tu WhatsApp de siempre, a la hora que sea.' },
        { who: 'El agente', title: 'Consulta tu agenda', text: 'Ve los espacios libres y ofrece las 10:00 o las 12:00.' },
        { who: 'Tu sistema', title: 'Guarda la cita', text: 'Queda con nombre, teléfono y motivo. Nadie la captura.' },
        { who: 'Tu equipo', title: 'Recibe el aviso', text: 'Y toma la conversación cuando el caso necesita a una persona.' },
      ],
    },
    compare: {
      title: 'Chatbot de respuestas o agente conectado',
      columns: ['Chatbot de respuestas', 'Agente conectado'],
      rows: [
        { label: 'Preguntas frecuentes', values: ['Sí, con textos fijos', 'Sí, con la información que tú apruebas'] },
        { label: 'Precio, existencia u horario del momento', values: ['No', 'Sí, lo consulta en tu sistema'] },
        { label: 'Citas, pedidos y prospectos', values: ['Quedan en el chat', 'Quedan registrados en tu sistema'] },
        { label: 'Casos difíciles', values: ['El cliente se queda atorado', 'Pasan a una persona, con la conversación completa'] },
      ],
    },
    servicesTitle: 'Qué puede hacer por tu negocio',
    services: [
      { title: 'Responder con tu información', text: 'Servicios, precios, horarios y políticas que tú revisas antes de activarlo.' },
      { title: 'Agendar y confirmar', text: 'Consulta espacios, aparta la cita y manda el recordatorio.' },
      { title: 'Levantar pedidos', text: 'Arma el pedido con cantidades y datos de entrega, listo para que lo confirmes.' },
      { title: 'Registrar prospectos', text: 'Pregunta lo necesario y los guarda en tu CRM con su siguiente paso.' },
      { title: 'Pasar con una persona', text: 'Tú decides qué temas no contesta y a quién le avisa.' },
      { title: 'Mostrar lo que pasa', text: 'Conversaciones, citas y pedidos en un lugar que puedes revisar.' },
    ],
    steps: [
      { title: 'Vemos tus mensajes', text: 'Qué te preguntan más y qué hace hoy tu equipo con cada conversación.' },
      { title: 'Recibes la propuesta', text: 'Qué va a resolver, con qué se conecta, precio y plazo por escrito.' },
      { title: 'Lo pruebas tú primero', text: 'Tu equipo le escribe como cliente y corregimos antes de abrirlo.' },
      { title: 'Lo activamos', text: 'Empieza con los temas acordados y se ajusta con conversaciones reales.' },
    ],
    prices: [
      { label: 'Agente conectado', value: `Desde ${fmtMXN(AGENTE_DESDE)} MXN`, note: `Implementación, más ${fmtMXN(AGENTE_MES_DESDE)} MXN al mes de operación. Los mensajes que cobra Meta van aparte.` },
      { label: 'Sistema de reservas', value: 'Desde $16,000 MXN', note: 'Si todavía no tienes una agenda a la cual conectarlo.' },
      { label: 'CRM', value: 'Desde $22,000 MXN', note: 'Si quieres dar seguimiento a cada prospecto en un solo lugar.' },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta un agente de IA para WhatsApp?',
        a: `Desde ${fmtMXN(AGENTE_DESDE)} MXN de implementación y ${fmtMXN(AGENTE_MES_DESDE)} MXN al mes, más IVA. El precio final depende de las tareas que resuelve, los sistemas que conecta y el volumen de conversaciones. Los mensajes que cobra Meta van aparte. Recibes todo por escrito antes de empezar.`,
      },
      {
        q: '¿Meta cobra por los mensajes?',
        a: 'Sí, según el tipo de mensaje. Desde octubre de 2026, las respuestas normales a tus clientes tienen 1,000 mensajes sin costo al mes por número, y después se cobran por mensaje. Las plantillas, como recordatorios y promociones, tienen su propia tarifa. Meta puede cambiar estos precios.',
      },
      {
        q: '¿Puedo conservar mi número de WhatsApp?',
        a: 'En muchos casos sí. Depende de cómo usas hoy tu número y de tu cuenta de Meta. Lo revisamos antes de cotizar para que no pierdas el contacto con tus clientes.',
      },
      {
        q: '¿Qué pasa si el agente no sabe la respuesta?',
        a: 'Avisa a una persona de tu equipo y le deja la conversación completa. Como cualquier inteligencia artificial puede equivocarse, así que limitamos los temas que contesta y lo pruebas antes de activarlo.',
      },
      {
        q: '¿Con qué sistemas se puede conectar?',
        a: 'Con sistemas que permitan conexión, como calendarios, hojas de cálculo, CRM, inventarios o puntos de venta. Si el tuyo no lo permite, te lo decimos antes de cotizar y vemos otra opción.',
      },
    ],
    demosTitle: 'Prueba cada pieza',
    demosNote: 'Los negocios son ficticios. El asistente de la demo usa respuestas programadas; en tu proyecto se conecta a tu WhatsApp y a tu información.',
    demos: ['asistente', 'agenda', 'crm'],
    related: [
      { href: '/automatizacion', label: 'Automatización de procesos' },
      { href: '/sistemas', label: 'Sistemas a la medida' },
      { href: '/blog/cuanto-cuesta-agente-ia-whatsapp', label: 'Cuánto cuesta un agente de IA' },
      { href: '/precios', label: 'Precios y planes' },
    ],
    waText: 'Hola, vi su página de agentes de IA y quiero uno para el WhatsApp de mi negocio.',
    serviceType: 'Implementación de agentes de IA para WhatsApp',
    areaServed: AREA,
  },
  {
    path: '/automatizacion',
    lang: 'es',
    title: 'Automatización de procesos para empresas',
    description:
      'Automatizamos tareas repetidas: pedidos, cotizaciones, recordatorios, inventario y reportes, conectando los sistemas que ya usas. Estudio en Querétaro.',
    name: 'Automatización de procesos',
    eyebrow: 'Automatización · Integraciones',
    h1: 'Automatización de procesos para que tu equipo deje de capturar lo mismo dos veces',
    intro: [
      'Automatizar un proceso es hacer que un dato se capture una sola vez y llegue solo a donde se necesita: del formulario al CRM, del pedido al inventario, de la venta al reporte.',
      'Automatizamos por partes. Empezamos por una tarea concreta, la que más tiempo quita, y la dejamos funcionando antes de pasar a la siguiente. Conectamos lo que ya usas y construimos solo lo que falta.',
    ],
    problemsTitle: 'Señales de que conviene automatizar',
    problems: [
      { title: 'Copias y pegas todos los días', text: 'Del WhatsApp al Excel, del Excel al sistema y del sistema a un correo.' },
      { title: 'Todo depende de que alguien se acuerde', text: 'El recordatorio, el seguimiento y la cotización salen solo si esa persona no está ocupada.' },
      { title: 'El reporte llega tarde', text: 'Para saber cómo va el mes hay que juntar archivos y corregir números que no coinciden.' },
    ],
    flow: {
      title: 'Un pedido, sin capturarlo cuatro veces',
      intro: 'Ejemplo de un proceso automatizado en una distribuidora. Los datos son ficticios.',
      steps: [
        { who: 'Entrada', title: 'Llega un pedido', text: 'Por tu página, un formulario o WhatsApp, siempre con los mismos datos.' },
        { who: 'Inventario', title: 'Se revisa la existencia', text: 'Si alcanza, se aparta. Si no, se avisa a compras.' },
        { who: 'Cliente', title: 'Recibe su confirmación', text: 'Con productos, total y fecha de entrega.' },
        { who: 'Dirección', title: 'Se actualiza el reporte', text: 'La venta ya aparece sin esperar al cierre de mes.' },
      ],
    },
    servicesTitle: 'Qué se puede automatizar',
    services: [
      { title: 'Prospectos y seguimiento', text: 'Cada contacto entra al CRM, se asigna y genera su recordatorio.' },
      { title: 'Cotizaciones', text: 'Se arman con tus precios y formato, listas para revisar y enviar.' },
      { title: 'Citas y recordatorios', text: 'Confirmaciones y avisos sin llamar uno por uno.' },
      { title: 'Inventario y pedidos', text: 'Existencias que se descuentan solas y avisos cuando algo se está acabando.' },
      { title: 'Reportes', text: 'Ventas, pendientes y resultados reunidos en un tablero o un correo programado.' },
      { title: 'Atención por WhatsApp', text: 'Un agente de IA que contesta y arranca el proceso correcto.' },
    ],
    steps: [
      { title: 'Elegimos un proceso', text: 'Nos enseñas cómo se hace hoy, paso por paso y con quién.' },
      { title: 'Recibes la propuesta', text: 'Qué se automatiza, qué sigue siendo manual, precio y plazo por escrito.' },
      { title: 'Probamos en paralelo', text: 'Corre junto al proceso actual hasta que los resultados coinciden.' },
      { title: 'Lo dejamos en marcha', text: 'Con capacitación y avisos por si algo falla.' },
    ],
    prices: [
      { label: 'Automatización por proceso', value: `Desde ${fmtMXN(AUTOMATIZACION_DESDE)} MXN`, note: 'Depende de los pasos, los sistemas que se conectan y el volumen.' },
      { label: 'Punto de venta', value: 'Desde $14,000 MXN', note: 'Si el proceso empieza en caja: ventas, inventario y reportes.' },
      { label: 'CRM', value: 'Desde $22,000 MXN', note: 'Si lo que se pierde es el seguimiento a clientes.' },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta automatizar un proceso?',
        a: `Desde ${fmtMXN(AUTOMATIZACION_DESDE)} MXN más IVA por proceso, según cuántos pasos tiene y qué sistemas hay que conectar. Recibes alcance, precio y plazo por escrito antes de empezar. Algunas herramientas de terceros cobran su propia mensualidad, y te lo indicamos en la propuesta.`,
      },
      {
        q: '¿Tengo que cambiar los sistemas que ya uso?',
        a: 'No necesariamente. Primero vemos si tus sistemas permiten conectarse. Si uno no lo permite, te explicamos las opciones y lo que cuesta cada una.',
      },
      {
        q: '¿Por dónde conviene empezar?',
        a: 'Por una tarea que se repite todos los días, sigue siempre las mismas reglas y hoy consume tiempo de alguien. Es más fácil de probar y se nota pronto si vale la pena seguir.',
      },
      {
        q: '¿Cuál es la diferencia entre automatizar y usar inteligencia artificial?',
        a: 'Una automatización sigue reglas fijas: si pasa esto, haz aquello. La inteligencia artificial sirve cuando hay que interpretar algo, como un mensaje escrito con otras palabras. Muchos procesos no la necesitan.',
      },
      {
        q: '¿Qué pasa si algo falla?',
        a: 'Configuramos avisos para que alguien se entere y pueda seguir a mano. El soporte después de la entrega queda definido en la propuesta.',
      },
    ],
    cases: ['amq-capacitaciones', 'ordenar505'],
    demos: ['crm', 'punto-de-venta', 'agenda'],
    related: [
      { href: '/agente-ia-whatsapp', label: 'Agente de IA para WhatsApp' },
      { href: '/sistemas', label: 'Sistemas a la medida' },
      { href: '/sistemas-pos', label: 'Sistemas POS' },
      { href: '/precios', label: 'Precios y planes' },
    ],
    waText: 'Hola, vi su página de automatización y quiero automatizar un proceso de mi empresa.',
    serviceType: 'Automatización de procesos de negocio',
    areaServed: AREA,
  },
]
