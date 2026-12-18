/**
 * Traducciones: único archivo con todos los textos del sitio, en español (por defecto) e inglés.
 * Los archivos de src/data/ tienen solo estructura (íconos, logos, fechas); el texto vive acá.
 *
 * Reglas de contenido (ver README): sin "co-fundador", sin "en producción", y para
 * TuPropIA/TuAgencIA sin "agentes" ni "tool calling"; sin Mercado Libre en TuAgencIA.
 * Los productos de GP Tech están en etapa comercial: no hablar de clientes ni de uso real.
 * TuPropIA y TuAgencIA son trabajo en conjunto ("con mi socio" / "with my partner").
 * CI (GitHub Actions): solo el backend de TuPropIA.
 * En inglés nunca se declara fluidez: "English: technical reading and writing".
 */

export const languages = ['es', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'es';

/** Ruta de la home de cada idioma. */
export const langPaths: Record<Lang, string> = { es: '/', en: '/en/' };

/** Clave de localStorage con la preferencia de idioma. */
export const LANG_STORAGE_KEY = 'lang';

export function isLang(value: unknown): value is Lang {
  return languages.includes(value as Lang);
}

const es = {
  meta: {
    title: 'Federico Gómez · Desarrollador Backend Python | IA y agentes',
    description:
      'Desarrollador backend con más de 11 años de experiencia. Python, IA aplicada, LangChain y LangGraph, y arquitecturas SaaS. Disponibilidad inmediata.',
    ogLocale: 'es_AR',
  },
  ui: {
    skip: 'Saltar al contenido',
    goHome: 'ir al inicio',
    newTab: '(se abre en una pestaña nueva)',
    talk: 'Hablemos',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    navAria: 'Secciones',
    navMenuAria: 'Secciones (menú)',
    footerNavAria: 'Secciones (pie de página)',
    langAria: 'Idioma',
    langNames: { es: 'Español', en: 'English' },
    nav: {
      inicio: 'Inicio',
      'sobre-mi': 'Sobre mí',
      'gp-tech': 'GP Tech',
      arquitectura: 'Arquitectura',
      stack: 'Stack',
      experiencia: 'Experiencia',
      contacto: 'Contacto',
    },
  },
  hero: {
    role: 'Desarrollador Backend Python | IA y agentes',
    description: 'Desarrollo soluciones digitales escalables con Python, Inteligencia Artificial y visión de negocio.',
    highlightsAria: 'Especialidades',
    highlights: ['Python', 'IA & Agentes', 'Productos SaaS'],
    availability: 'Disponibilidad inmediata · Busco relación de dependencia',
    ctaAbout: 'Conocé más sobre mí',
    downloadCv: 'Descargar CV',
  },
  about: {
    title: 'Sobre mí',
    photoAlt: 'Federico Gómez, retrato profesional',
    paragraphs: [
      'Desarrollador backend con más de 11 años de experiencia en plataformas de turismo y e-commerce. Hoy construyo productos con IA en GP Tech, mi empresa de productos con IA, donde desarrollamos con mi socio TuPropIA y TuAgencIA, plataformas SaaS multitenant con un bot que atiende consultas por WhatsApp, califica leads y agenda visitas.',
      'Antes fui referente técnico en turismo y e-commerce: APIs REST, integraciones con proveedores internacionales, ERP y facturación electrónica (Odoo, AFIP/ARCA) y microservicios serverless en AWS. Python como lenguaje principal desde 2023 (uso previo en AWS Lambda en TIJE Travel) y Django/FastAPI desde 2023. Trabajo a diario con desarrollo asistido por IA (Claude Code), con plan propio y revisión de todo el código.',
    ],
    stats: [
      { value: '11+ años', label: 'de experiencia' },
      { value: 'Desde 2023', label: 'Python como lenguaje principal' },
      { value: '3 sistemas', label: 'de GP Tech, mi empresa' },
    ],
    seeExperience: 'Ver mi experiencia',
  },
  gptech: {
    title: 'GP Tech',
    subtitle: 'Mi empresa de productos con IA',
    note: 'Tres sistemas: TuPropIA y TuAgencIA, que desarrollamos con mi socio, y Vitrina.',
    projects: {
      tupropia: {
        tagline: 'CRM inmobiliario con IA',
        description:
          'Automatización de consultas y gestión de leads inmobiliarios mediante un bot conversacional con IA.',
        featuresTitle: 'Funcionalidades',
        features: [
          'Bot conversacional con acciones validadas',
          'WhatsApp e Instagram',
          'Integración con Tokko',
          'Calificación automática de contactos',
          'Gestión de conversaciones',
          'Arquitectura SaaS multitenant',
        ],
        chat: {
          title: 'Inmobiliaria',
          messages: ['¡Hola! ¿En qué podemos ayudarte?', 'Quiero ver propiedades'],
        },
      },
      tuagencia: {
        tagline: 'CRM para concesionarias con IA',
        description:
          'Una solución tecnológica para automatizar consultas, gestionar potenciales compradores y potenciar las ventas del sector automotor. Mismo núcleo que TuPropIA, con su propio vertical.',
        featuresTitle: 'Funcionalidades',
        features: [
          'Bot conversacional con IA',
          'Gestión de leads',
          'Automatización de consultas',
          'Integración con canales de comunicación',
        ],
        chat: {
          title: 'Concesionaria',
          messages: ['¿En qué podemos ayudarte?', 'Busco un auto usado'],
        },
      },
      vitrina: {
        tagline: 'Plantilla modular de tiendas y webs a medida',
        description:
          'Cada comercio activa los módulos que necesita, sin redeploy. Pensada para comercios como una pastelería y una petshop.',
        /** Vitrina no tiene logo propio: línea con el logo de GP Tech y etiqueta de estado. */
        byline: 'Producto de GP Tech',
        badge: 'Próximo lanzamiento',
        featuresTitle: 'Módulos',
        features: [
          'Catálogo',
          'Pedidos y señas',
          'Pagos (Mercado Pago, transferencia, efectivo)',
          'Envíos',
          'Turnos',
          'Presupuestos',
          'IA',
        ],
      },
    },
  },
  architecture: {
    title: 'Cómo funciona TuPropIA',
    subtitle: 'Arquitectura del bot conversacional de TuPropIA',
    flowAria: 'Flujo de un mensaje, paso a paso',
    steps: [
      { title: 'WhatsApp Cloud API', detail: 'Mensaje del contacto' },
      { title: 'Webhook', detail: 'Validación HMAC-SHA256 y rate limiting con Redis' },
      { title: 'Cola de procesamiento', detail: 'Redis + workers RQ (asíncrono)' },
      {
        title: 'Bot de IA',
        detail:
          'OpenAI API con salida estructurada (JSON Schema estricto), búsqueda híbrida con pgvector y validación de acciones del lado del servidor',
      },
      { title: 'Validación en el servidor', detail: 'Acciones ESCALAR, CALIFICAR y VISITA' },
      { title: 'CRM', detail: 'Contacto calificado, historial y resumen de la conversación' },
    ],
    decisionsTitle: 'Decisiones de diseño',
    decisions: [
      {
        title: 'Acciones validadas en el servidor',
        text: 'El bot propone acciones, pero nunca las ejecuta por su cuenta: el servidor las valida antes de escribir en el CRM.',
      },
      {
        title: 'RAG propio, sin frameworks',
        text: 'Embeddings, búsqueda semántica y generación implementados directamente con el SDK de OpenAI y pgvector, para controlar calidad y costos.',
      },
      {
        title: 'SaaS multitenant',
        text: 'Cada inmobiliaria trabaja sobre sus propios datos, con roles y planes.',
      },
    ],
    hybrid: {
      title: 'Búsqueda híbrida',
      intro: 'Sin frameworks: el pedido del contacto se convierte en una búsqueda en cuatro pasos.',
      steps: [
        { title: 'Extracción de criterios', text: 'Un LLM extrae los criterios del pedido.' },
        { title: 'Filtro SQL', text: 'Los criterios se aplican como filtros en la base.' },
        { title: 'Relajación progresiva', text: 'Si no hay resultados, los criterios se relajan en 6 niveles.' },
        { title: 'Orden por similitud', text: 'Los resultados se ordenan por similitud de embeddings con pgvector.' },
      ],
    },
  },
  vitrinaAI: {
    title: 'IA en Vitrina',
    subtitle: 'Los módulos de IA de la plantilla',
    items: [
      {
        title: 'IA multi-proveedor',
        text: 'Claude u OpenAI con LangChain y salida estructurada. Textos de productos como borrador y registro del costo por llamada, con cupo mensual.',
      },
      {
        title: 'Lectura de comprobantes',
        text: 'La IA extrae los datos del comprobante de pago y el código decide: siempre hay una persona en el circuito.',
      },
      {
        title: 'Asistente con LangGraph',
        text: '9 herramientas para turnos y consultas del comercio, confirmación humana de reservas con interrupt y checkpointer propio validado con la suite de conformidad de LangGraph.',
        note: '35 escenarios de evaluación corridos con OpenAI: 30 de 35 al inicio y 103 de 105 en tres corridas tras corregir las herramientas, a unos US$ 0,007 por corrida completa. Son pruebas propias: no implican cobertura total.',
      },
    ],
  },
  quality: {
    title: 'Calidad y testing',
    subtitle: 'Cómo se verifica el código de los sistemas de GP Tech',
    items: [
      {
        title: '1.200+ tests de backend',
        text: 'Suite de pytest en TuPropIA y TuAgencIA, generada con asistencia de Claude Code. Vitrina suma más de 500 tests en el backend.',
      },
      { title: 'CI con GitHub Actions', text: 'Integración continua en el backend de TuPropIA.' },
      { title: 'E2E con Playwright', text: 'Tests de punta a punta con Playwright sobre los flujos completos.' },
    ],
  },
  stack: {
    title: 'Stack tecnológico',
    subtitle: 'Herramientas y tecnologías con las que trabajo',
    categories: {
      backend: 'Backend',
      frontend: 'Frontend',
      ia: 'Inteligencia Artificial',
      datos: 'Bases de datos',
      cloud: 'Cloud e infraestructura',
      otras: 'Otras tecnologías',
    },
    /** Nombres de tecnología que cambian según el idioma (el resto se muestra igual). */
    techNames: {} as Record<string, string>,
    carouselAria: 'Tecnologías con las que trabajo',
    trackAria: 'Lista de tecnologías (desplazable)',
    prev: 'Tecnologías anteriores',
    next: 'Tecnologías siguientes',
    pause: 'Pausar el movimiento automático',
  },
  experience: {
    title: 'Mi trayectoria',
    subtitle: 'Experiencia construyendo soluciones a escala',
    summary: {
      value: '11+ años',
      label: 'de experiencia',
      text: 'Backend, integraciones y liderazgo técnico; hoy, productos con IA en GP Tech.',
    },
    present: 'Actualidad',
    techAria: 'Tecnologías',
    duration: { year: 'año', years: 'años', month: 'mes', months: 'meses', and: 'y', lessThanMonth: 'menos de un mes' },
    jobs: {
      gptech: {
        role: 'Desarrollador de Software e IA',
        company: 'GP Tech · empresa propia de productos con IA',
        summary:
          'Empresa propia que desarrolla productos con IA para negocios: TuPropIA (inmobiliarias), TuAgencIA (concesionarias, sobre el mismo núcleo multi-vertical) y Vitrina, una plantilla modular de tiendas y webs a medida.',
        highlights: [
          'TuPropIA / TuAgencIA. Desarrollamos con mi socio un CRM SaaS multitenant (Django 5 + DRF, PostgreSQL 16 + pgvector, Redis/RQ, Docker; panel en React + TypeScript) con roles, planes, cuotas y créditos: 155 operaciones REST y 65 migraciones. Producto propio, de los requisitos a la etapa comercial.',
          'Bot conversacional por WhatsApp e Instagram con OpenAI: una llamada con salida estructurada (JSON Schema estricto); el servidor valida las acciones (calificar lead, agendar visita con control de conflictos de horario, escalar a un humano) antes de ejecutarlas.',
          'Búsqueda híbrida sin frameworks: extracción de criterios con LLM, filtro SQL, relajación progresiva en 6 niveles y orden por similitud de embeddings (pgvector).',
          'Transcripción de audios (Whisper), análisis automático de conversaciones (interés y viabilidad) y recontacto con plantillas de WhatsApp, en workers asíncronos RQ.',
          'Integraciones: WhatsApp Cloud API (webhooks con HMAC-SHA256, rate limiting con Redis), Tokko, Google Calendar y Mercado Libre (vertical inmobiliario).',
          'Más de 1.200 tests de backend (generados con asistencia de agentes de IA, Claude Code), CI en GitHub Actions para el backend de TuPropIA y tests e2e con Playwright.',
          'Vitrina (plantilla de tiendas y webs a medida). Backend modular en FastAPI y SQLAlchemy async: 14 módulos que se activan por comercio sin redeploy, 224 operaciones de API en 4 capas y más de 500 tests en el backend. Tienda SSR con Astro en Cloudflare Workers y panel en React 19 + TypeScript con cliente tipado generado del OpenAPI.',
          'IA multi-proveedor (Claude u OpenAI) con LangChain y salida estructurada: lectura de comprobantes de pago donde la IA extrae y el código decide (humano en el circuito), textos de productos como borrador, y registro del costo por llamada con cupo mensual.',
          'Asistente de tienda con LangGraph: tool calling con 9 herramientas (turnos y consultas del comercio), confirmación humana de reservas con interrupt, checkpointer propio validado con la suite de conformidad de LangGraph, defensa ante prompt injection y suite de 35 escenarios de evaluación.',
        ],
        tech: ['Django 5', 'DRF', 'PostgreSQL 16', 'pgvector', 'Redis', 'RQ', 'Docker', 'React', 'TypeScript', 'OpenAI API'],
      },
      e2e: {
        role: 'Senior Backend Developer & Technical Lead',
        company: 'E2E Travel Solutions',
        summary:
          'Desarrollo backend de plataformas del sector turismo con Python y Django: integraciones y APIs REST con múltiples proveedores internacionales.',
        highlights: [
          'Servicios e integraciones con Django y FastAPI en proyectos como SafeTravel; microservicios serverless en AWS (Lambda, API Gateway, SQS, DynamoDB).',
          'Integración de ERP de facturación (Odoo y Sperta) vía API: generación de facturas y recibos y obtención de los PDF para el cliente.',
          'Facturación electrónica con AFIP/ARCA mediante una API externa, en reemplazo de la integración con Sperta.',
          'Optimización de un proceso crítico: de ~1 minuto a ~20 segundos de ejecución.',
          'Referente técnico del equipo: arquitecturas, revisiones de código y coordinación de desarrolladores.',
          'Flujo de trabajo asistido por IA: análisis propio del incidente, contraste del plan con IA, implementación con Claude Code, revisión del código y pruebas antes de pasar a QA.',
        ],
        tech: ['Python', 'Django', 'FastAPI', 'AWS Lambda', 'API Gateway', 'SQS', 'DynamoDB', 'Claude Code'],
      },
      improntus: {
        role: 'Magento Developer / Technical Lead',
        company: 'Improntus',
        summary: 'Módulos custom en Magento 2 e integración frontend-backend mediante GraphQL.',
        highlights: [
          'Evolución y mantenimiento de un ecosistema de 5 tiendas productivas.',
          'Coordinación de un equipo de +6 desarrolladores.',
        ],
        tech: ['PHP', 'Magento 2', 'GraphQL'],
      },
      lyracons: {
        role: 'Core Developer',
        company: 'Lyracons (adquirida por Valtech en 2022)',
        summary:
          'Desarrollé el backend de la plataforma e-commerce de La Nación (Libook) sobre Magento 2.4, con arquitectura Headless PWA y servicios GraphQL; fue el primer proyecto con GraphQL de la empresa, con contacto directo con el cliente. Fui el único desarrollador Core asignado al backend en la etapa inicial y luego coordiné a un desarrollador incorporado hasta la salida a producción.',
        highlights: [],
        tech: ['Arquitectura backend', 'APIs'],
      },
      tije: {
        role: 'Full Stack Developer (Senior)',
        company: 'TIJE Travel',
        summary:
          'Evolución de Junior a Senior en 5 años sobre plataformas web de turismo; Symfony / Doctrine, módulo de gestión y control de reservas.',
        highlights: [
          'Participé en la migración tecnológica con microservicios en AWS Lambda (Python), API Gateway y DynamoDB (últimos 6 meses).',
          'Trabajo con MongoDB y bases relacionales; integraciones REST y SOAP con proveedores externos.',
        ],
        tech: ['PHP', 'Symfony', 'Doctrine', 'Python', 'AWS Lambda', 'DynamoDB', 'MongoDB', 'SOAP'],
      },
    },
  },
  contact: {
    title: '¿Hablamos?',
    text: 'Estoy abierto a nuevas oportunidades, proyectos tecnológicos y colaboraciones.',
    availability: 'Disponibilidad inmediata · Busco relación de dependencia',
    profile:
      'Buenos Aires, Argentina · Remoto o híbrido · Idiomas: Español (nativo), Inglés (técnico: lectura y escritura)',
    gptechTagline: 'Innovación. Tecnología. Soluciones.',
    gptechText: 'De desarrollador a creador de productos tecnológicos con GP Tech, mi empresa de productos con IA.',
    gptechCta: 'Conocé más',
  },
  footer: {
    rights: 'Todos los derechos reservados.',
    gptech: 'GP Tech, mi empresa de productos con IA',
  },
};

export type Dict = typeof es;

const en: Dict = {
  meta: {
    title: 'Federico Gómez · Backend Developer (Python) | AI & Agents',
    description:
      'Backend developer with 11+ years of experience. Python, applied AI, LangChain and LangGraph, and SaaS architectures. Available immediately.',
    ogLocale: 'en_US',
  },
  ui: {
    skip: 'Skip to content',
    goHome: 'back to top',
    newTab: '(opens in a new tab)',
    talk: "Let's talk",
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    navAria: 'Sections',
    navMenuAria: 'Sections (menu)',
    footerNavAria: 'Sections (footer)',
    langAria: 'Language',
    langNames: { es: 'Español', en: 'English' },
    nav: {
      inicio: 'Home',
      'sobre-mi': 'About',
      'gp-tech': 'GP Tech',
      arquitectura: 'Architecture',
      stack: 'Stack',
      experiencia: 'Experience',
      contacto: 'Contact',
    },
  },
  hero: {
    role: 'Backend Developer (Python) | AI & Agents',
    description: 'I build scalable digital solutions with Python, AI and a business mindset.',
    highlightsAria: 'Specialties',
    highlights: ['Python', 'AI & Agents', 'SaaS products'],
    availability: 'Available immediately · Open to full-time employment',
    ctaAbout: 'More about me',
    downloadCv: 'Download CV',
  },
  about: {
    title: 'About me',
    photoAlt: 'Federico Gómez, professional portrait',
    paragraphs: [
      'Backend developer with more than 11 years of experience in travel and e-commerce platforms. Today I build AI products at GP Tech, my own AI product company, where I built TuPropIA and TuAgencIA with my partner: multitenant SaaS platforms with a bot that answers inquiries on WhatsApp, qualifies leads and books visits.',
      'Before that I was a technical lead in travel and e-commerce: REST APIs, integrations with international providers, ERP and electronic invoicing (Odoo, AFIP/ARCA) and serverless microservices on AWS. Python has been my main language since 2023 (I used it earlier on AWS Lambda at TIJE Travel), and I have worked with Django and FastAPI since 2023. I use AI-assisted development (Claude Code) every day: I write the plan and review all the code.',
    ],
    stats: [
      { value: '11+ years', label: 'of experience' },
      { value: 'Since 2023', label: 'Python as my main language' },
      { value: '3 systems', label: 'at GP Tech, my company' },
    ],
    seeExperience: 'See my experience',
  },
  gptech: {
    title: 'GP Tech',
    subtitle: 'My own AI product company',
    note: 'Three systems: TuPropIA and TuAgencIA, built with my partner, and Vitrina.',
    projects: {
      tupropia: {
        tagline: 'AI-powered real estate CRM',
        description: 'Automated inquiries and real estate lead management through an AI conversational bot.',
        featuresTitle: 'Features',
        features: [
          'Conversational bot with validated actions',
          'WhatsApp and Instagram',
          'Tokko integration',
          'Automatic contact qualification',
          'Conversation management',
          'Multitenant SaaS architecture',
        ],
        chat: {
          title: 'Real estate agency',
          messages: ['Hi! How can we help you?', 'I want to see properties'],
        },
      },
      tuagencia: {
        tagline: 'AI-powered CRM for car dealerships',
        description:
          'A solution to automate inquiries, manage potential buyers and boost car sales. Built on the same core as TuPropIA, with its own vertical.',
        featuresTitle: 'Features',
        features: [
          'AI conversational bot',
          'Lead management',
          'Inquiry automation',
          'Communication channel integrations',
        ],
        chat: {
          title: 'Car dealership',
          messages: ['How can we help you?', "I'm looking for a used car"],
        },
      },
      vitrina: {
        tagline: 'Modular template for online stores and custom websites',
        description:
          'Each shop turns on only the modules it needs, with no redeploy. Designed for shops such as a bakery and a pet store.',
        byline: 'A GP Tech product',
        badge: 'Launching soon',
        featuresTitle: 'Modules',
        features: [
          'Catalog',
          'Orders and deposits',
          'Payments (Mercado Pago, bank transfer, cash)',
          'Shipping',
          'Appointments',
          'Quotes',
          'AI',
        ],
      },
    },
  },
  architecture: {
    title: 'How TuPropIA works',
    subtitle: "Architecture of TuPropIA's conversational bot",
    flowAria: 'Flow of a message, step by step',
    steps: [
      { title: 'WhatsApp Cloud API', detail: 'Incoming message from a contact' },
      { title: 'Webhook', detail: 'HMAC-SHA256 validation and rate limiting with Redis' },
      { title: 'Processing queue', detail: 'Redis + RQ workers (asynchronous)' },
      {
        title: 'AI bot',
        detail:
          'OpenAI API with structured output (strict JSON Schema), hybrid search with pgvector and server-side action validation',
      },
      { title: 'Server-side validation', detail: 'ESCALATE, QUALIFY and VISIT actions' },
      { title: 'CRM', detail: 'Qualified contact, history and conversation summary' },
    ],
    decisionsTitle: 'Design decisions',
    decisions: [
      {
        title: 'Actions validated on the server',
        text: 'The bot proposes actions but never runs them on its own: the server validates them before writing to the CRM.',
      },
      {
        title: 'Custom RAG, no frameworks',
        text: 'Embeddings, semantic search and generation built directly with the OpenAI SDK and pgvector, to control quality and costs.',
      },
      {
        title: 'Multitenant SaaS',
        text: 'Each real estate agency works on its own data, with roles and plans.',
      },
    ],
    hybrid: {
      title: 'Hybrid search',
      intro: "No frameworks: a contact's request is turned into a four-step search.",
      steps: [
        { title: 'Criteria extraction', text: 'An LLM extracts the criteria from the request.' },
        { title: 'SQL filter', text: 'The criteria are applied as filters in the database.' },
        { title: 'Progressive relaxation', text: 'If there are no results, the criteria are relaxed across 6 levels.' },
        { title: 'Ranking by similarity', text: 'Results are ranked by embedding similarity with pgvector.' },
      ],
    },
  },
  vitrinaAI: {
    title: 'AI in Vitrina',
    subtitle: "The template's AI modules",
    items: [
      {
        title: 'Multi-provider AI',
        text: 'Claude or OpenAI with LangChain and structured output. Draft product descriptions, plus per-call cost tracking with a monthly quota.',
      },
      {
        title: 'Payment receipt reading',
        text: 'The AI extracts the data from the payment receipt and the code makes the decision, with a person always in the loop.',
      },
      {
        title: 'Assistant with LangGraph',
        text: '9 tools for appointments and store queries, human confirmation of bookings with interrupt, and a custom checkpointer validated against the LangGraph conformance suite.',
        note: '35 evaluation scenarios run with OpenAI: 30 of 35 at first and 103 of 105 across three runs after fixing the tools, at about US$ 0.007 per full run. These are my own tests: they do not imply full coverage.',
      },
    ],
  },
  quality: {
    title: 'Quality and testing',
    subtitle: "How the code behind GP Tech's systems is tested",
    items: [
      {
        title: '1,200+ backend tests',
        text: 'A pytest suite in TuPropIA and TuAgencIA, generated with the help of Claude Code. Vitrina adds more than 500 backend tests.',
      },
      { title: 'CI with GitHub Actions', text: 'Continuous integration for the TuPropIA backend.' },
      { title: 'E2E with Playwright', text: 'End-to-end tests with Playwright covering the complete flows.' },
    ],
  },
  stack: {
    title: 'Tech stack',
    subtitle: 'Tools and technologies I work with',
    categories: {
      backend: 'Backend',
      frontend: 'Frontend',
      ia: 'Artificial Intelligence',
      datos: 'Databases',
      cloud: 'Cloud and infrastructure',
      otras: 'Other technologies',
    },
    techNames: {
      'Facturación electrónica AFIP/ARCA': 'Electronic invoicing AFIP/ARCA',
    },
    carouselAria: 'Technologies I work with',
    trackAria: 'List of technologies (scrollable)',
    prev: 'Previous technologies',
    next: 'Next technologies',
    pause: 'Pause the automatic movement',
  },
  experience: {
    title: 'My career',
    subtitle: 'Experience building solutions at scale',
    summary: {
      value: '11+ years',
      label: 'of experience',
      text: 'Backend, integrations and technical leadership; today, AI products at GP Tech.',
    },
    present: 'Present',
    techAria: 'Technologies',
    duration: { year: 'year', years: 'years', month: 'month', months: 'months', and: 'and', lessThanMonth: 'less than a month' },
    jobs: {
      gptech: {
        role: 'Software & AI Developer',
        company: 'GP Tech · my own AI product company',
        summary:
          'My own company that builds AI products for businesses: TuPropIA (real estate agencies), TuAgencIA (car dealerships, on the same multi-vertical core) and Vitrina, a modular template for online stores and custom websites.',
        highlights: [
          'TuPropIA / TuAgencIA. Built with my partner: a multitenant SaaS CRM (Django 5 + DRF, PostgreSQL 16 + pgvector, Redis/RQ, Docker; dashboard in React + TypeScript) with roles, plans, quotas and credits: 155 REST operations and 65 migrations. Our own product, from requirements to the commercial stage.',
          'Conversational bot on WhatsApp and Instagram with OpenAI: one call with structured output (strict JSON Schema); the server validates the actions (qualify a lead, book a visit with schedule-conflict checks, escalate to a human) before running them.',
          'Hybrid search without frameworks: criteria extraction with an LLM, SQL filtering, progressive relaxation across 6 levels and ranking by embedding similarity (pgvector).',
          'Audio transcription (Whisper), automatic conversation analysis (interest and viability) and follow-up with WhatsApp templates, in asynchronous RQ workers.',
          'Integrations: WhatsApp Cloud API (webhooks with HMAC-SHA256, rate limiting with Redis), Tokko, Google Calendar and Mercado Libre (real estate vertical).',
          'More than 1,200 backend tests (generated with the help of AI agents, Claude Code), CI on GitHub Actions for the TuPropIA backend and e2e tests with Playwright.',
          'Vitrina (template for online stores and custom websites). Modular backend in FastAPI and async SQLAlchemy: 14 modules that can be enabled per shop with no redeploy, 224 API operations across 4 layers and more than 500 backend tests. SSR store with Astro on Cloudflare Workers and a dashboard in React 19 + TypeScript with a typed client generated from the OpenAPI spec.',
          'Multi-provider AI (Claude or OpenAI) with LangChain and structured output: payment receipt reading where the AI extracts and the code decides (human in the loop), product descriptions as drafts, and per-call cost tracking with a monthly quota.',
          'Store assistant with LangGraph: tool calling with 9 tools (appointments and store queries), human confirmation of bookings with interrupt, a custom checkpointer validated against the LangGraph conformance suite, prompt injection defenses and a suite of 35 evaluation scenarios.',
        ],
        tech: ['Django 5', 'DRF', 'PostgreSQL 16', 'pgvector', 'Redis', 'RQ', 'Docker', 'React', 'TypeScript', 'OpenAI API'],
      },
      e2e: {
        role: 'Senior Backend Developer & Technical Lead',
        company: 'E2E Travel Solutions',
        summary:
          'Backend development of travel platforms with Python and Django: integrations and REST APIs with multiple international providers.',
        highlights: [
          'Services and integrations with Django and FastAPI in projects such as SafeTravel; serverless microservices on AWS (Lambda, API Gateway, SQS, DynamoDB).',
          'Billing ERP integration (Odoo and Sperta) via API: issuing invoices and receipts and retrieving the PDFs for the client.',
          'Electronic invoicing with AFIP/ARCA through an external API, replacing the Sperta integration.',
          'Optimization of a critical process: from ~1 minute to ~20 seconds of execution time.',
          'Technical point of reference for the team: architecture, code reviews and developer coordination.',
          'AI-assisted workflow: my own incident analysis, cross-checking the plan with AI, implementation with Claude Code, then code review and testing before QA.',
        ],
        tech: ['Python', 'Django', 'FastAPI', 'AWS Lambda', 'API Gateway', 'SQS', 'DynamoDB', 'Claude Code'],
      },
      improntus: {
        role: 'Magento Developer / Technical Lead',
        company: 'Improntus',
        summary: 'Custom Magento 2 modules and frontend-backend integration through GraphQL.',
        highlights: [
          'Evolved and maintained an ecosystem of 5 live stores.',
          'Coordinated a team of 6+ developers.',
        ],
        tech: ['PHP', 'Magento 2', 'GraphQL'],
      },
      lyracons: {
        role: 'Core Developer',
        company: 'Lyracons (acquired by Valtech in 2022)',
        summary:
          "I built the backend of La Nación's e-commerce platform (Libook) on Magento 2.4, with a Headless PWA architecture and GraphQL services; it was the company's first GraphQL project, with direct contact with the client. I was the only Core developer on the backend in the initial stage, and later coordinated a developer who joined the project, through to launch.",
        highlights: [],
        tech: ['Backend architecture', 'APIs'],
      },
      tije: {
        role: 'Full Stack Developer (Senior)',
        company: 'TIJE Travel',
        summary:
          'Grew from Junior to Senior over 5 years working on travel web platforms; Symfony / Doctrine, booking management and control module.',
        highlights: [
          'Took part in the technology migration with microservices on AWS Lambda (Python), API Gateway and DynamoDB (last 6 months).',
          'Worked with MongoDB and relational databases; REST and SOAP integrations with external providers.',
        ],
        tech: ['PHP', 'Symfony', 'Doctrine', 'Python', 'AWS Lambda', 'DynamoDB', 'MongoDB', 'SOAP'],
      },
    },
  },
  contact: {
    title: "Let's talk",
    text: "I'm open to new opportunities, tech projects and collaborations.",
    availability: 'Available immediately · Open to full-time employment',
    profile:
      'Buenos Aires, Argentina · Remote or hybrid · Languages: Spanish (native), English: technical reading and writing',
    gptechTagline: 'Innovation. Technology. Solutions.',
    gptechText: 'From developer to tech product builder with GP Tech, my own AI product company.',
    gptechCta: 'Learn more',
  },
  footer: {
    rights: 'All rights reserved.',
    gptech: 'GP Tech, my own AI product company',
  },
};

export const translations: Record<Lang, Dict> = { es, en };

export function getDict(lang: Lang): Dict {
  return translations[lang];
}
