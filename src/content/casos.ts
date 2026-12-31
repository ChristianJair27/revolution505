import type { Caso } from './types'

// Casos de estudio. SOLO hechos verificables (revisados el 27-oct-2026):
//   · qué hace el cliente → su propio sitio público
//   · qué construimos     → sitio en vivo (crédito "Revolution505" en el footer cuando existe) o repo propio
// Sin métricas, cifras de resultados ni testimonios mientras el cliente no los confirme por escrito.
// Clientes autorizados por Christian: AMQ, Flyzz, La Peña de Santiago, Ríos Fiscal, LQC y ATAK.GG.
// La portada solo muestra CASOS_PORTADA; el resto vive en /portafolio.
// Prevent, Allende y ADR (24-dic-2026): Christian pidió mostrarlos; van con su estado real, no como clientes entregados.
// Demos con negocios ficticios: src/content/demos.ts (nunca aquí).

export const CASOS: Caso[] = [
  {
    slug: 'amq-capacitaciones',
    client: 'AMQ — Automanufacturas de Querétaro',
    sector: 'Maquinado CNC de precisión para la industria automotriz',
    kind: 'cliente',
    category: 'sistemas',
    title: 'CapacitaAMQ: plataforma de capacitación para colaboradores',
    summary:
      'Sistema web que AMQ usa en su operación diaria para capacitar a su personal: cursos, quizzes con calificación automática y certificados.',
    context:
      'AMQ fabrica partes maquinadas de precisión para la industria automotriz desde 2006, con certificación ISO 9001:2015, y opera en el Parque Industrial Bernardo Quintana, en El Marqués, Querétaro. Las capacitaciones internas (normas NOM, calidad e inducción) necesitaban un solo lugar donde asignarse, seguirse y comprobarse.',
    built: [
      'Catálogo de cursos con lecciones y material en video, PDF y presentaciones.',
      'Quizzes con calificación automática y certificado al aprobar.',
      'Credenciales de empleado y acceso con usuario y contraseña (JWT + bcrypt).',
      'Panel de administración para cursos, material y colaboradores, con subida de archivos.',
      'Frontend estático en Hostinger y API propia desplegada en Coolify (self-hosted).',
    ],
    stack: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js / Express', 'MySQL', 'Coolify'],
    liveUrl: 'https://capacitaciones.amq.com.mx/',
    liveLabel: 'capacitaciones.amq.com.mx',
    image: '/assets/casos/amq-capacitaciones.jpg',
    year: '2026',
    facts: [
      { label: 'Tipo', value: 'Sistema interno' },
      { label: 'Uso', value: 'Diario' },
      { label: 'Ubicación', value: 'P. I. Bernardo Quintana' },
      { label: 'Backend', value: 'API propia' },
    ],
    waText: 'Hola, vi el caso CapacitaAMQ en revolution505.com y me interesa un sistema similar para mi empresa.',
    service: { href: '/sistemas', label: 'Sistemas a medida' },
  },
  {
    slug: 'flyzz',
    client: 'Flyzz',
    sector: 'Servicios con drones: delivery, agro y entretenimiento',
    kind: 'cliente',
    category: 'web',
    title: 'Sitio corporativo para una empresa de servicios con drones',
    summary:
      'Sitio multipágina que presenta las tres líneas de negocio de Flyzz y concentra contacto, noticias y alianzas.',
    context:
      'Flyzz ofrece logística de última milla con drones autónomos (Flyzz Delivery), monitoreo y fumigación de precisión para cultivos (AgroFlyzz) y shows de drones y coberturas aéreas (Flyzz Entertainment). Necesitaba un sitio que explicara cada línea por separado y se viera a la altura de una empresa tecnológica.',
    built: [
      'Inicio con propuesta de valor, "cómo funciona" y las tres líneas de servicio.',
      'Página de servicios con sección propia para Delivery, Agro y Entertainment.',
      'Páginas de nosotros, organización, alianzas, noticias, galería y preguntas frecuentes.',
      'Contacto y páginas legales: aviso legal, privacidad, cookies y términos.',
      'Sitio generado como estático: carga rápida y hosting sencillo.',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Exportación estática'],
    liveUrl: 'https://flyzz.com.mx/',
    liveLabel: 'flyzz.com.mx',
    image: '/assets/casos/flyzz.jpg?v=2',
    facts: [
      { label: 'Tipo', value: 'Sitio corporativo' },
      { label: 'Líneas', value: '3 servicios' },
      { label: 'Framework', value: 'Next.js' },
      { label: 'Estado', value: 'En línea' },
    ],
    waText: 'Hola, vi el sitio de Flyzz en el portafolio de Revolution505 y quiero un sitio corporativo así.',
    service: { href: '/desarrollo-web-queretaro', label: 'Desarrollo web en Querétaro' },
  },
  {
    slug: 'la-pena-de-santiago',
    client: 'La Peña de Santiago',
    sector: 'Restaurante de cocina queretana en el Centro Histórico',
    kind: 'cliente',
    category: 'web',
    title: 'Sitio para restaurante con menú, reservaciones y facturación',
    summary:
      'Sitio para un restaurante queretano con dos sucursales: menú por secciones, reservaciones, eventos y solicitud de factura.',
    context:
      'La Peña de Santiago es un restaurante de cocina queretana tradicional con dos sucursales en el Centro Histórico de Querétaro (Guerrero y Madero): desayunos, comida a la carta, buffet y eventos. Sus clientes preguntaban lo mismo todos los días: menú, horarios, cómo reservar y cómo facturar.',
    built: [
      'Menú por secciones (incluido el buffet) y platillos destacados.',
      'Reservaciones, eventos especiales y datos de cada sucursal con enlace a Maps.',
      'Página de facturación para solicitar CFDI.',
      'Asistente virtual (chatbot) y botón de WhatsApp para dudas rápidas.',
      'Galería y páginas legales: términos, privacidad, aviso legal y cookies.',
    ],
    stack: ['React', 'Vite', 'TypeScript'],
    liveUrl: 'https://xn--lapeadesantiago-1qb.com/',
    liveLabel: 'lapeñadesantiago.com',
    image: '/assets/casos/la-pena-de-santiago.jpg?v=2',
    facts: [
      { label: 'Tipo', value: 'Sitio de restaurante' },
      { label: 'Sucursales', value: '2' },
      { label: 'Extras', value: 'Facturación + chatbot' },
      { label: 'Zona', value: 'Centro Histórico QRO' },
    ],
    waText: 'Hola, vi el sitio de La Peña de Santiago en el portafolio de Revolution505 y quiero algo así para mi restaurante.',
    service: { href: '/paginas-web-para-restaurantes', label: 'Páginas web para restaurantes' },
  },
  {
    slug: 'corporativo-rios',
    client: 'Corporativo Ríos (Ríos Fiscal)',
    sector: 'Despacho de contadores públicos y abogados fiscalistas',
    kind: 'cliente',
    category: 'web',
    title: 'Sitio para despacho contable y fiscal en Querétaro',
    summary:
      'Sitio profesional para un despacho contable: servicios, perfil del titular, el despacho y contacto directo por WhatsApp.',
    context:
      'Corporativo Ríos (Ríos Zúñiga & Cía. S.C.) es un despacho de contadores públicos certificados y abogados fiscalistas en Querétaro que atiende a PYMES y empresas en defensa fiscal, auditoría, contabilidad y CFDI. Necesitaba un sitio que transmitiera confianza y llevara a los prospectos a pedir asesoría.',
    built: [
      'Páginas de servicios, "sobre mí", despacho, galería y contacto.',
      'Llamados a "Solicitar asesoría" y botón de WhatsApp en todo el sitio.',
      'Datos estructurados de despacho contable (schema Accountant) para búsquedas locales.',
      'Aviso de privacidad y aviso legal.',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Schema.org'],
    liveUrl: 'https://riosfiscal.mx/',
    liveLabel: 'riosfiscal.mx',
    image: '/assets/casos/corporativo-rios.jpg',
    facts: [
      { label: 'Tipo', value: 'Sitio profesional' },
      { label: 'Sector', value: 'Contable / fiscal' },
      { label: 'Contacto', value: 'WhatsApp' },
      { label: 'SEO', value: 'Schema local' },
    ],
    waText: 'Hola, vi el sitio de Corporativo Ríos en el portafolio de Revolution505 y quiero un sitio así para mi despacho.',
    service: { href: '/paginas-web-para-contadores-y-despachos', label: 'Páginas web para contadores y despachos' },
  },
  {
    slug: 'amq-sitio-web',
    client: 'Sitio web de AMQ — Automanufacturas de Querétaro',
    sector: 'Maquinado CNC de precisión para la industria automotriz',
    kind: 'cliente',
    category: 'web',
    title: 'Sitio web bilingüe para una empresa de maquinado CNC',
    summary:
      'Sitio en español e inglés que presenta los servicios, la planta y la calidad de AMQ y lleva a compradores a solicitar cotización.',
    context:
      'AMQ maquina partes de precisión para la industria automotriz en El Marqués, Querétaro. Su sitio tiene que explicar capacidades técnicas a compradores e ingenieros, en español y en inglés, y facilitar que pidan una cotización.',
    built: [
      'Páginas de servicios: torneado CNC y tipo suizo, fresado, rectificado, metrología y maquinado automotriz.',
      'Secciones de infraestructura, clientes, galería, nosotros y preguntas frecuentes.',
      'Versión en español y en inglés.',
      'Solicitud de cotización, contacto y bolsa de trabajo.',
      'Aviso de privacidad y control de cookies.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'GSAP'],
    liveUrl: 'https://www.amq.com.mx/',
    liveLabel: 'amq.com.mx',
    image: '/assets/casos/amq-sitio-web.jpg',
    year: '2026',
    facts: [
      { label: 'Tipo', value: 'Sitio corporativo' },
      { label: 'Idiomas', value: 'Español e inglés' },
      { label: 'Sector', value: 'Industrial' },
      { label: 'Estado', value: 'En línea' },
    ],
    waText: 'Hola, vi el sitio de AMQ en el portafolio de Revolution505 y quiero un sitio así para mi empresa.',
    service: { href: '/paginas-web-para-empresas-industriales', label: 'Páginas web para empresas industriales' },
  },
  {
    slug: 'ordenar505',
    client: 'Ordenar505',
    sector: 'Punto de venta para restaurantes (producto de Revolution505)',
    kind: 'propio',
    category: 'sistemas',
    title: 'Ordenar505: punto de venta para restaurantes',
    summary:
      'Sistema propio para operar un restaurante: mesas, pedidos, cocina, caja y reportes. Está en uso en dos restaurantes.',
    context:
      'Un restaurante necesita que mesero, cocina y caja vean lo mismo al mismo tiempo. Construimos Ordenar505 como sistema propio para llevar el servicio completo desde el navegador, con cada restaurante en su propia instalación.',
    built: [
      'Mapa de mesas con estado, consumo y tiempo, y toma de pedidos por categoría.',
      'Pantalla de cocina para los pedidos en curso.',
      'Caja con apertura de turno, corte y registro de gastos.',
      'Reportes de ventas y de productos vendidos.',
      'Control de asistencia del personal y bitácora de temperaturas.',
      'Permisos por rol: administración, caja y meseros.',
    ],
    stack: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Node.js / Express', 'MySQL', 'Socket.IO', 'Docker'],
    image: '/assets/casos/ordenar505.jpg',
    imageNote: 'Pantalla de mesas del sistema, con datos de ejemplo.',
    year: '2026',
    facts: [
      { label: 'Tipo', value: 'Punto de venta' },
      { label: 'Uso', value: '2 restaurantes' },
      { label: 'Módulos', value: 'Mesas, cocina y caja' },
      { label: 'Acceso', value: 'Privado' },
    ],
    waText: 'Hola, vi el punto de venta Ordenar505 en revolution505.com y me interesa para mi restaurante.',
    service: { href: '/sistemas-pos', label: 'Sistemas POS' },
  },
  {
    slug: 'atak-gg',
    client: 'ATAK.GG',
    sector: 'Plataforma de stats y torneos de League of Legends (producto de Revolution505)',
    kind: 'propio',
    category: 'sistemas',
    title: 'ATAK.GG: stats en tiempo real y torneos con la API de Riot',
    summary:
      'Producto propio: estadísticas de jugadores, meta, torneos con códigos oficiales de Riot y brackets automáticos, sin anuncios.',
    context:
      'La escena competitiva de League of Legends en LATAM organizaba torneos con herramientas genéricas. Construimos ATAK.GG como producto propio para tener stats y torneos en un solo lugar, en el navegador y sin anuncios.',
    built: [
      'Perfiles, historial de partidas y estadísticas con datos oficiales de la Riot API.',
      'Creación de torneos con códigos oficiales de Riot y brackets automáticos.',
      'Sección de meta, social, cuentas de usuario y dashboard.',
      'API propia en Node.js con MySQL, desplegada en Coolify (self-hosted).',
      'ATAK Companion para Windows: overlay en partida y coach de draft.',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Node.js / Express', 'MySQL', 'Riot API', 'Electron', 'Coolify'],
    liveUrl: 'https://atakgg.revolution505.com/',
    liveLabel: 'atakgg.revolution505.com',
    image: '/assets/casos/atak-gg.jpg?v=2',
    facts: [
      { label: 'Tipo', value: 'Producto propio' },
      { label: 'Datos', value: 'Riot API oficial' },
      { label: 'Hosting', value: 'Coolify self-host' },
      { label: 'Extra', value: 'App de escritorio' },
    ],
    waText: 'Hola, vi ATAK.GG en el portafolio de Revolution505 y me interesa una plataforma web a medida.',
    service: { href: '/sistemas', label: 'Sistemas a medida' },
  },
  {
    slug: 'revolutioncam',
    client: 'RevolutionCAM',
    sector: 'Software CAM para talleres de maquinado (producto de Revolution505)',
    kind: 'propio',
    category: 'sistemas',
    title: 'RevolutionCAM: programación de torno y fresa en el navegador',
    summary:
      'Producto propio en desarrollo: importa el dibujo de la pieza, calcula las trayectorias y genera el programa para torno y fresa.',
    context:
      'Programar una pieza CNC suele requerir software pesado instalado en un equipo específico. RevolutionCAM es nuestro producto en desarrollo para hacerlo desde el navegador: el archivo del cliente se lee en su propio equipo y no se sube a ningún servidor.',
    built: [
      'Torno de 2 ejes: careado, desbaste, acabado, ranurado, roscado y tronzado.',
      'Fresado 2.5D: planeado, cajeado, contorno, taladrado y machueleado.',
      'Importación de archivos DXF y STEP.',
      'Visor 3D con simulación de la trayectoria.',
      'Salida de programa para controles Haas, Fanuc y Siemens, en etapa de validación.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Docker'],
    liveUrl: 'https://cam.revolution505.com/',
    liveLabel: 'cam.revolution505.com',
    image: '/assets/casos/revolutioncam.jpg',
    imageNote: 'Pieza de ejemplo incluida en el programa.',
    year: '2026',
    facts: [
      { label: 'Tipo', value: 'Software industrial' },
      { label: 'Estado', value: 'En desarrollo' },
      { label: 'Importa', value: 'DXF y STEP' },
      { label: 'Uso', value: 'En el navegador' },
    ],
    waText: 'Hola, vi RevolutionCAM en el portafolio de Revolution505 y me interesa un sistema para mi taller.',
    service: { href: '/sistemas', label: 'Sistemas a medida' },
  },
  {
    slug: 'lqc',
    client: 'LQC — League Querétaro Championship',
    sector: 'Liga de esports de League of Legends (proyecto de Revolution505)',
    kind: 'propio',
    category: 'web',
    title: 'Sitio de liga de esports con clasificación en vivo',
    summary:
      'Sitio de la liga de esports de Revolution505: torneos, galería administrable, registro de equipos y tabla de posiciones en vivo.',
    context:
      'LQC es la liga competitiva de League of Legends que organiza Revolution505 en Querétaro. El sitio tenía que servir a jugadores, equipos y patrocinadores, y mostrar la clasificación del torneo en curso sin capturarla a mano.',
    built: [
      'Páginas de torneos, galería, acerca, contacto, reglamento y carta de jugador.',
      'Galería administrable: fotos y videos desde base de datos y almacenamiento (Supabase).',
      'Tabla de posiciones y emparejamientos en vivo leídos de la API pública de ATAK.GG.',
      'Registro de equipos con panel de administración (inscripciones abiertas o cerradas por bandera).',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Supabase', 'Docker'],
    liveUrl: 'https://lqc.revolution505.com/',
    liveLabel: 'lqc.revolution505.com',
    image: '/assets/casos/lqc.jpg?v=2',
    year: '2026',
    facts: [
      { label: 'Tipo', value: 'Proyecto propio' },
      { label: 'Datos', value: 'En vivo (ATAK.GG)' },
      { label: 'Galería', value: 'Administrable' },
      { label: 'Base', value: 'Supabase' },
    ],
    waText: 'Hola, vi el sitio de LQC en el portafolio de Revolution505 y me interesa un sitio con datos en vivo.',
    service: { href: '/desarrollo-web-queretaro', label: 'Desarrollo web en Querétaro' },
  },
  {
    slug: 'rev505',
    client: 'REV505 — Revolt Protocol Esports',
    sector: 'Equipo de League of Legends de Querétaro (proyecto de Revolution505)',
    kind: 'propio',
    category: 'web',
    title: 'Sitio oficial de un equipo de League of Legends',
    summary:
      'Sitio del equipo de esports de Revolution505: plantilla, resultados, patrocinadores y una página para postularse al equipo.',
    context:
      'REV505 es un equipo de League of Legends de Querétaro que compite en la LQC. Necesitaba un sitio con identidad propia donde la gente conociera a los jugadores, siguiera sus resultados y supiera cómo unirse o patrocinar.',
    built: [
      'Página del equipo con sus jugadores, roles y enlace a sus estadísticas en ATAK.GG.',
      'Secciones de resultados, nosotros, patrocinadores y contacto.',
      'Página para postularse al equipo y acceso directo a Discord.',
      'Animaciones con botón para pausarlas.',
    ],
    stack: ['Sitio web', 'Datos de ATAK.GG', 'Discord'],
    liveUrl: 'https://rev505.revolution505.com/',
    liveLabel: 'rev505.revolution505.com',
    image: '/assets/casos/rev505.jpg',
    facts: [
      { label: 'Tipo', value: 'Proyecto propio' },
      { label: 'Juego', value: 'League of Legends' },
      { label: 'Compite en', value: 'LQC' },
      { label: 'Estado', value: 'En línea' },
    ],
    waText: 'Hola, vi el sitio de REV505 en el portafolio de Revolution505 y quiero un sitio para mi equipo o proyecto.',
    service: { href: '/desarrollo-web-queretaro', label: 'Desarrollo web en Querétaro' },
  },
  {
    slug: 'prevent',
    client: 'Prevent Distribuidora Farmacéutica',
    sector: 'Distribución farmacéutica en San Juan del Río, Querétaro',
    kind: 'prototipo',
    category: 'sistemas',
    title: 'Prevent: administración e inventario para distribuidora farmacéutica',
    summary:
      'Vista previa navegable de un sistema de inventario, compras, caducidades y ventas, preparada como parte de una propuesta.',
    context:
      'Una distribuidora farmacéutica maneja miles de claves, varias sucursales y productos que caducan. Preparamos esta vista previa para que el cliente pudiera recorrer el sistema completo antes de decidir.',
    built: [
      'Tablero con venta del día, pedidos y caducidades próximas.',
      'Pedido de compra sugerido según ventas, existencias y caducidades.',
      'Inventario por sucursal con búsqueda y código de barras.',
      'Traspasos, ventas, clientes, crédito y reportes.',
      'Permisos por rol y portal para que los clientes levanten pedidos.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts'],
    image: '/assets/casos/prevent.jpg',
    imageNote: 'Tablero de la vista previa. Todas las cifras son datos de muestra.',
    year: '2026',
    facts: [
      { label: 'Tipo', value: 'Sistema de inventario' },
      { label: 'Estado', value: 'Vista previa' },
      { label: 'Módulos', value: 'Compras a reportes' },
      { label: 'Datos', value: 'De muestra' },
    ],
    waText: 'Hola, vi el sistema de inventario del portafolio de Revolution505 y me interesa uno para mi empresa.',
    service: { href: '/sistemas', label: 'Sistemas a medida' },
  },
  {
    slug: 'allende-solutions',
    client: 'Allende Solutions',
    sector: 'Renta de cuatrimotos, vehículos y administración de propiedades en San Miguel de Allende',
    kind: 'proceso',
    category: 'web',
    title: 'Sitio bilingüe para servicios en San Miguel de Allende',
    summary:
      'Sitio de una página en español e inglés para renta y venta de cuatrimotos, renta de vehículos y administración de propiedades.',
    context:
      'Allende Solutions atiende a visitantes y propietarios en San Miguel de Allende, muchos de ellos de habla inglesa. El sitio presenta cuatro servicios distintos y lleva a cada persona a escribir por WhatsApp.',
    built: [
      'Versiones en español e inglés.',
      'Accesos directos a los cuatro servicios desde la primera pantalla.',
      'Formulario de contacto y botones de WhatsApp.',
      'Aviso de privacidad en los dos idiomas.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    image: '/assets/casos/allende-solutions.jpg',
    imageNote: 'Vista previa con contenido y fotos provisionales.',
    year: '2026',
    facts: [
      { label: 'Tipo', value: 'Sitio bilingüe' },
      { label: 'Estado', value: 'En proceso' },
      { label: 'Idiomas', value: 'Español e inglés' },
      { label: 'Zona', value: 'San Miguel de Allende' },
    ],
    waText: 'Hola, vi el sitio de Allende Solutions en el portafolio de Revolution505 y quiero un sitio en dos idiomas.',
    service: { href: '/desarrollo-web-queretaro', label: 'Desarrollo web en Querétaro' },
  },
  {
    slug: 'adr-herramientas',
    client: 'ADR Herramientas y Servicios',
    sector: 'Herramienta de corte, portaherramientas y sujeción para maquinado',
    kind: 'prototipo',
    category: 'web',
    title: 'Catálogo industrial con carrito y panel de inventario',
    summary:
      'Prototipo de tienda para herramienta industrial, con catálogo, carrito y seguimiento de pedidos, y un panel aparte para controlar el inventario.',
    context:
      'Quien vende herramienta industrial necesita que el comprador encuentre la pieza correcta y que el almacén sepa qué hay. Este prototipo muestra las dos partes: la tienda que ve el cliente y el panel que usa el equipo.',
    built: [
      'Catálogo de productos con ficha, aplicaciones y contacto con un asesor.',
      'Carrito, pedido y consulta de pedidos anteriores.',
      'Cuentas de usuario y sección de administración.',
      'Panel de inventario con existencias, alertas de stock bajo, proveedores y reportes.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    image: '/assets/casos/adr-herramientas.jpg',
    imageNote: 'Página de inicio del prototipo.',
    year: '2026',
    facts: [
      { label: 'Tipo', value: 'Tienda industrial' },
      { label: 'Estado', value: 'Prototipo' },
      { label: 'Incluye', value: 'Tienda e inventario' },
      { label: 'Sector', value: 'Maquinado' },
    ],
    waText: 'Hola, vi el catálogo industrial del portafolio de Revolution505 y quiero vender así mis productos.',
    service: { href: '/tiendas-en-linea', label: 'Tiendas en línea' },
  },
]

/** Los 4 proyectos de clientes de la portada, uno por giro. Solo kind 'cliente'. */
export const CASOS_PORTADA = ['la-pena-de-santiago', 'corporativo-rios', 'flyzz', 'amq-sitio-web']

export const KIND_LABEL: Record<Caso['kind'], string> = {
  cliente: 'Cliente',
  propio: 'Proyecto propio',
  proceso: 'Proyecto en proceso',
  prototipo: 'Prototipo',
}

export function getCaso(slug: string): Caso | undefined {
  return CASOS.find((c) => c.slug === slug)
}

/** "AMQ — Automanufacturas de Querétaro" → "AMQ" · "Corporativo Ríos (Ríos Fiscal)" → "Corporativo Ríos" */
export function casoShortName(c: Caso): string {
  return c.client.split(' — ')[0].split(' (')[0]
}

/** Tipo de proyecto para tarjetas (primer hecho del caso: "Sitio corporativo", "Sistema interno"…). */
export function casoTipo(c: Caso): string {
  return c.facts.find((f) => f.label === 'Tipo')?.value ?? (c.category === 'web' ? 'Sitio web' : 'Sistema')
}
