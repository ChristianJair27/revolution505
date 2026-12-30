import type { Landing } from './types'

// Landings por giro (26-dic-2026). Precios, plazos y alcances: solo los de src/content/home.ts.
// Casos: proyectos reales de casos.ts. Demos: negocios ficticios de demos.ts, etiquetadas como tales.

const AREA = ['Querétaro', 'México']

const PRECIOS_SITIO = [
  { label: 'Plan Esencial', value: '$6,500 MXN', note: 'Una página con WhatsApp y formulario. 5 a 7 días hábiles.' },
  { label: 'Plan Profesional', value: '$12,500 MXN', note: 'Hasta 5 páginas, blog y panel para editar. 10 a 15 días hábiles.' },
]

const PASOS_SITIO = [
  { title: 'Nos cuentas tu negocio', text: 'Por WhatsApp, correo o llamada. Sin costo.' },
  { title: 'Recibes la propuesta', text: 'Alcance, precio y plazo por escrito antes de empezar.' },
  { title: 'Apruebas el diseño', text: 'Lo ves antes de programar, con 2 rondas de cambios incluidas.' },
  { title: 'Publicamos tu sitio', text: 'Lo damos de alta en Google y te enseñamos a usarlo.' },
]

export const LANDINGS_GIRO: Landing[] = [
  {
    path: '/paginas-web-para-restaurantes',
    lang: 'es',
    title: 'Páginas web para restaurantes y cafés',
    description:
      'Páginas web para restaurantes: menú en línea, reservaciones por WhatsApp, sucursales con mapa y facturación. Desde $6,500 MXN más IVA. Mira una demo y cotiza.',
    name: 'Páginas web para restaurantes',
    eyebrow: 'Restaurantes · Cafés · Bares',
    h1: 'Páginas web para restaurantes: tu menú, tus reservaciones y tus sucursales en un solo lugar',
    intro: [
      'Quien busca dónde comer quiere tres cosas: ver el menú, saber dónde estás y reservar sin llamar. Si tu menú es un PDF que no abre o solo vive en redes sociales, esa mesa se va a otro lado.',
      'Hicimos el sitio de La Peña de Santiago, restaurante de cocina queretana con dos sucursales en el Centro Histórico, y desarrollamos Ordenar505, nuestro propio punto de venta para restaurantes. Conocemos la operación, no solo el diseño.',
    ],
    problemsTitle: 'Por dónde se pierden comensales',
    problems: [
      { title: 'El menú no se lee en celular', text: 'Un PDF pesado o una foto borrosa obliga a hacer zoom. Muchos cierran antes de ver el primer platillo.' },
      { title: 'Las mismas preguntas todo el día', text: 'Horario, ubicación, reservaciones y factura. Tu equipo contesta mensajes en plena hora pico.' },
      { title: 'Dependes de plataformas ajenas', text: 'Si solo existes en redes o apps de entrega, no controlas cómo te encuentran ni quién te contacta.' },
    ],
    servicesTitle: 'Qué puede llevar la página de tu restaurante',
    services: [
      { title: 'Menú por secciones', text: 'Texto real, rápido de leer en celular y que Google puede entender.' },
      { title: 'Reservaciones por WhatsApp', text: 'El cliente elige día, hora y personas, y te llega el mensaje armado.' },
      { title: 'Sucursales y horarios', text: 'Cada ubicación con su mapa, teléfono y horario.' },
      { title: 'Solicitud de factura', text: 'Página para que el cliente mande sus datos fiscales sin ocupar a tu cajero.' },
      { title: 'Eventos y promociones', text: 'Espacio para buffet, grupos, fechas especiales y menú de temporada.' },
      { title: 'Conexión con punto de venta', text: 'Si también quieres ordenar mesas, cocina y caja, lo cotizamos como sistema aparte.' },
    ],
    steps: PASOS_SITIO,
    prices: [
      ...PRECIOS_SITIO,
      { label: 'Punto de venta', value: 'Desde $18,000 MXN', note: 'Sistema aparte: ventas, inventario y cortes. Mesas y cocina se cotizan según tu operación.' },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta una página web para un restaurante?',
        a: 'Desde $6,500 MXN más IVA para una página con menú, ubicación y WhatsApp. Un sitio de hasta 5 páginas, con panel para editar, cuesta $12,500 MXN más IVA. Si necesitas reservaciones con agenda propia, van en el plan Premium de $22,500 MXN más IVA.',
      },
      {
        q: '¿Puedo cambiar precios y platillos yo mismo?',
        a: 'Sí, desde el plan Profesional, que incluye panel para editar y 2 horas de capacitación. Si prefieres no tocar nada, el mantenimiento mensual cubre los cambios desde $800 MXN más IVA.',
      },
      {
        q: '¿La página recibe reservaciones?',
        a: 'Sí. Lo más sencillo es un formulario que arma el mensaje y lo manda a tu WhatsApp. También hacemos sistemas de reservas con agenda y confirmaciones, desde $16,000 MXN más IVA.',
      },
      {
        q: '¿También hacen punto de venta para restaurantes?',
        a: 'Sí. Desarrollamos Ordenar505, un sistema propio con mesas, cocina y caja, y hacemos puntos de venta a la medida. Puedes probar una demo en esta página sin registrarte.',
      },
    ],
    cases: ['la-pena-de-santiago', 'ordenar505'],
    demos: ['astro-restaurant', 'punto-de-venta', 'asistente'],
    related: [
      { href: '/agente-ia-whatsapp', label: 'Agente de IA para WhatsApp' },
      { href: '/sistemas-pos', label: 'Sistemas POS' },
      { href: '/desarrollo-web-queretaro', label: 'Desarrollo web en Querétaro' },
      { href: '/tiendas-en-linea', label: 'Tiendas en línea' },
      { href: '/precios', label: 'Precios y planes' },
    ],
    waText: 'Hola, vi su página para restaurantes y quiero cotizar un sitio para mi negocio.',
    serviceType: 'Diseño de páginas web para restaurantes',
    areaServed: AREA,
  },
  {
    path: '/tiendas-en-linea',
    lang: 'es',
    title: 'Tiendas en línea para negocios en México',
    description:
      'Creamos tu tienda en línea con catálogo, carrito y pedidos por WhatsApp. Plan de $22,500 MXN más IVA, con hosting y dominio por 1 año. Prueba una demo.',
    name: 'Tiendas en línea',
    eyebrow: 'Tiendas en línea · E-commerce',
    h1: 'Tiendas en línea para vender sin depender de contestar cada mensaje',
    intro: [
      'Vender por redes funciona hasta que hay que mandar fotos, precios y existencias a mano, una conversación a la vez. Una tienda en línea muestra tu catálogo completo y deja que el cliente arme su pedido cuando quiera.',
      'La construimos dentro del plan Premium: hasta 12 páginas, panel para administrar tu contenido y capacitación para tu equipo. Tú decides si el pedido termina en pago en línea o en una conversación de WhatsApp.',
    ],
    problemsTitle: 'Señales de que ya necesitas una tienda',
    problems: [
      { title: 'Repites precios todo el día', text: 'Cada venta empieza con las mismas preguntas y se enfría si tardas en contestar.' },
      { title: 'Tu catálogo vive en un PDF', text: 'Se desactualiza, no se puede buscar y Google no muestra tus productos.' },
      { title: 'Los pedidos se pierden en el chat', text: 'Sin un registro claro, se confunden cantidades, direcciones y pagos.' },
    ],
    servicesTitle: 'Qué incluye tu tienda en línea',
    services: [
      { title: 'Catálogo por categorías', text: 'Fotos, precio, descripción y variantes, pensado primero para celular.' },
      { title: 'Carrito y pedido', text: 'El cliente ve su total antes de confirmar y tú recibes el pedido completo.' },
      { title: 'Panel para administrar', text: 'Agregas productos y cambias precios sin depender de nosotros.' },
      { title: 'WhatsApp conectado', text: 'El pedido puede llegarte como mensaje listo para confirmar.' },
      { title: 'SEO y medición', text: 'Títulos y descripciones listos para Google, y Analytics para ver de dónde llegan tus pedidos.' },
      { title: 'Correos con tu dominio', text: 'Cuentas corporativas para atender pedidos con el nombre de tu negocio.' },
    ],
    steps: PASOS_SITIO,
    prices: [
      { label: 'Plan Premium con tienda', value: '$22,500 MXN', note: 'Hasta 12 páginas y 60 días de soporte. 20 a 25 días hábiles.' },
      { label: 'Conexión con otros sistemas', value: 'A cotizar', note: 'Inventario, punto de venta o facturación que ya uses.' },
      { label: 'Mantenimiento', value: 'Desde $800 MXN/mes', note: 'Opcional: respaldos, actualizaciones y cambios.' },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta una tienda en línea?',
        a: 'Con Revolution505 cuesta $22,500 MXN más IVA dentro del plan Premium. Incluye hasta 12 páginas, panel para administrar, hosting y dominio por un año. Las comisiones de la plataforma de pago las cobra cada proveedor aparte.',
      },
      {
        q: '¿Cuánto tarda en estar lista?',
        a: 'De 20 a 25 días hábiles. El plazo depende de que tengamos tus fotos, precios y descripciones, y queda por escrito en la propuesta.',
      },
      {
        q: '¿Puedo vender sin cobrar en línea?',
        a: 'Sí. El cliente arma su pedido y te llega por WhatsApp para confirmar pago y entrega. Es una buena forma de empezar y después agregar el pago en línea.',
      },
      {
        q: '¿Se puede conectar con mi inventario o punto de venta?',
        a: 'En muchos casos sí. Revisamos qué sistema usas y si permite conectarse, y lo cotizamos por escrito antes de empezar.',
      },
    ],
    demos: ['tienda', 'asistente', 'crm'],
    related: [
      { href: '/agente-ia-whatsapp', label: 'Agente de IA para WhatsApp' },
      { href: '/precios', label: 'Precios y planes' },
      { href: '/sistemas-pos', label: 'Sistemas POS' },
      { href: '/desarrollo-web-queretaro', label: 'Desarrollo web en Querétaro' },
      { href: '/hosting-y-administracion-web', label: 'Hosting y mantenimiento' },
    ],
    waText: 'Hola, vi su página de tiendas en línea y quiero cotizar una para mi negocio.',
    serviceType: 'Desarrollo de tiendas en línea',
    areaServed: AREA,
  },
  {
    path: '/paginas-web-para-contadores-y-despachos',
    lang: 'es',
    title: 'Páginas web para contadores y despachos',
    description:
      'Páginas web para contadores, abogados y despachos: servicios claros, perfil profesional, aviso de privacidad y asesoría por WhatsApp. Desde $6,500 MXN más IVA.',
    name: 'Páginas web para contadores y despachos',
    eyebrow: 'Contadores · Abogados · Consultores',
    h1: 'Páginas web para contadores y despachos que dan confianza antes de la primera llamada',
    intro: [
      'Nadie entrega su contabilidad o su caso a un desconocido. Antes de escribirte, tu próximo cliente busca tu nombre, revisa quién eres y compara. Tu página tiene que responder esas dudas en un minuto.',
      'Hicimos el sitio de Corporativo Ríos, despacho de contadores y abogados fiscalistas en Querétaro, con servicios explicados, perfil del titular y datos estructurados para búsquedas locales.',
    ],
    problemsTitle: 'Lo que frena a un cliente potencial',
    problems: [
      { title: 'No queda claro qué resuelves', text: 'Una lista de términos fiscales no le dice a un dueño de negocio si puedes ayudarle con su problema.' },
      { title: 'No sabe quién lo va a atender', text: 'Sin nombre, cédula ni trayectoria del titular, el despacho parece uno más.' },
      { title: 'Todo depende de recomendaciones', text: 'Si no apareces al buscar en tu ciudad, solo creces cuando alguien se acuerda de ti.' },
    ],
    servicesTitle: 'Qué incluye la página de tu despacho',
    services: [
      { title: 'Servicios en lenguaje claro', text: 'Contabilidad, defensa fiscal, nómina o lo que ofrezcas, explicado para quien no es contador.' },
      { title: 'Perfil del titular y equipo', text: 'Formación, cédula y experiencia que tú nos confirmes.' },
      { title: 'Asesoría por WhatsApp', text: 'Botón y formulario que preguntan lo necesario para atender el caso.' },
      { title: 'Aviso de privacidad', text: 'Página lista para publicar el aviso de tu despacho y consentimiento en el formulario.' },
      { title: 'SEO local', text: 'Títulos, ubicación y datos estructurados para aparecer cuando buscan en tu ciudad.' },
      { title: 'Blog opcional', text: 'Fechas fiscales y dudas frecuentes que atraen visitas. Incluido desde el plan Profesional.' },
    ],
    steps: PASOS_SITIO,
    prices: [
      ...PRECIOS_SITIO,
      { label: 'CRM para prospectos', value: 'Desde $22,000 MXN', note: 'Sistema aparte para dar seguimiento a clientes y casos.' },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta una página web para un despacho contable?',
        a: 'Desde $6,500 MXN más IVA para una sola página. La mayoría de los servicios de un despacho caben mejor en un sitio de hasta 5 páginas, que cuesta $12,500 MXN más IVA e incluye blog y panel para editar.',
      },
      {
        q: '¿Ustedes escriben los textos?',
        a: 'Te ayudamos a ordenar y redactar a partir de lo que nos cuentes. Tú revisas y apruebas todo, porque la información fiscal o legal la valida el despacho.',
      },
      {
        q: '¿Sirve también para abogados, notarías o consultores?',
        a: 'Sí. La estructura es parecida: servicios claros, perfil de quien atiende y una forma fácil de pedir asesoría. El contenido se adapta a cada profesión.',
      },
      {
        q: '¿Voy a aparecer en Google?',
        a: 'Dejamos el sitio listo para que Google lo entienda y lo damos de alta en Search Console. La posición depende de la competencia, el contenido y el tiempo, así que nadie puede garantizarte el primer lugar.',
      },
    ],
    cases: ['corporativo-rios'],
    demos: ['astro-accounting-firm', 'agenda', 'crm'],
    related: [
      { href: '/desarrollo-web-queretaro', label: 'Desarrollo web en Querétaro' },
      { href: '/paginas-web-para-consultorios', label: 'Páginas web para consultorios' },
      { href: '/soporte-it-queretaro', label: 'Soporte IT en Querétaro' },
      { href: '/precios', label: 'Precios y planes' },
    ],
    waText: 'Hola, vi su página para contadores y despachos y quiero cotizar un sitio.',
    serviceType: 'Diseño de páginas web para despachos',
    areaServed: AREA,
  },
  {
    path: '/paginas-web-para-empresas-industriales',
    lang: 'es',
    title: 'Páginas web para empresas industriales',
    description:
      'Páginas web para talleres y proveedores industriales: capacidades, certificaciones, versión en inglés y formulario de cotización. Desde $6,500 MXN más IVA.',
    name: 'Páginas web para empresas industriales',
    eyebrow: 'Manufactura · Maquinado · Proveedores B2B',
    h1: 'Páginas web para empresas industriales que necesitan convencer a un comprador',
    intro: [
      'Un comprador industrial revisa tu sitio antes de pedir cotización. Quiere ver qué procesos manejas, con qué equipo, qué certificaciones tienes y cómo mandar un plano. Si no lo encuentra, pasa al siguiente proveedor.',
      'Trabajamos con AMQ, Automanufacturas de Querétaro: hicimos su sitio bilingüe y la plataforma con la que capacitan a su personal todos los días.',
    ],
    problemsTitle: 'Por qué un comprador descarta a un proveedor',
    problems: [
      { title: 'No ve tus capacidades', text: 'Sin procesos, materiales y equipo a la vista, no sabe si puedes fabricar su pieza.' },
      { title: 'El sitio solo está en español', text: 'Muchas decisiones de compra se toman fuera de México o en equipos bilingües.' },
      { title: 'Pedir cotización toma demasiado', text: 'Un correo genérico sin cantidad, material ni plano inicia una cadena de preguntas.' },
    ],
    servicesTitle: 'Qué puede llevar tu sitio industrial',
    services: [
      { title: 'Capacidades y equipo', text: 'Procesos, materiales y maquinaria presentados de forma fácil de comparar.' },
      { title: 'Calidad y certificaciones', text: 'Tus certificados vigentes en un lugar visible, tal como los acredites.' },
      { title: 'Versión en inglés', text: 'Estructura bilingüe para compradores nacionales y extranjeros.' },
      { title: 'Solicitud de cotización', text: 'Formulario que pide lo necesario para cotizar bien desde el primer mensaje.' },
      { title: 'Sistemas internos', text: 'Capacitación, inventario o seguimiento de pedidos, cotizados como proyecto aparte.' },
      { title: 'Soporte cerca de ti', text: 'Estamos en Querétaro y también damos soporte IT a empresas.' },
    ],
    steps: PASOS_SITIO,
    prices: [
      ...PRECIOS_SITIO,
      { label: 'Sistema a la medida', value: 'A cotizar', note: 'Capacitación, inventario o portales internos, según alcance.' },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta una página web para una empresa industrial?',
        a: 'Un sitio de hasta 5 páginas cuesta $12,500 MXN más IVA. Si solo necesitas una página de presentación, empieza en $6,500 MXN más IVA. La versión en inglés se incluye en la propuesta según el número de páginas.',
      },
      {
        q: '¿Pueden hacer el sitio en español e inglés?',
        a: 'Sí. El sitio de AMQ, por ejemplo, es bilingüe. Lo planeamos desde el inicio para que cada idioma tenga su propia versión para Google.',
      },
      {
        q: '¿Hacen sistemas internos además del sitio?',
        a: 'Sí. Para AMQ desarrollamos una plataforma de capacitación con cursos, evaluaciones y certificados que usan en su operación diaria. Cada sistema se cotiza por escrito según su alcance.',
      },
      {
        q: '¿Qué necesitan para empezar?',
        a: 'Tus procesos principales, fotos de la planta o de piezas que puedas mostrar, certificaciones vigentes y un contacto para cotizaciones. Si algo es confidencial, no se publica.',
      },
    ],
    cases: ['amq-sitio-web', 'amq-capacitaciones'],
    demos: ['astro-industrial-b2b', 'crm'],
    related: [
      { href: '/automatizacion', label: 'Automatización de procesos' },
      { href: '/soporte-it-queretaro', label: 'Soporte IT en Querétaro' },
      { href: '/sistemas', label: 'Sistemas a la medida' },
      { href: '/desarrollo-web-queretaro', label: 'Desarrollo web en Querétaro' },
      { href: '/precios', label: 'Precios y planes' },
    ],
    waText: 'Hola, vi su página para empresas industriales y quiero cotizar un sitio para mi empresa.',
    serviceType: 'Diseño de páginas web para industria',
    areaServed: AREA,
  },
]
